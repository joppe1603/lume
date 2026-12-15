<?php
/** Plugin Name: MAUYI Betalen en één keer leveren
 * Staging. Payment confirmation, cleared cash, and a guaranteed supplier total
 * are separate facts. Off by default. No HTTP endpoint can submit financial proof.
 */
defined('ABSPATH') || exit;

function ma_auto_mode(){
    return get_option('ma_automatic_fulfilment','no')==='yes';
}
function ma_auto_active(){
    return ma_auto_mode() && mauyi_is_open() && get_option('mauyi_selfnamed_dispatch_enabled')==='yes'
        && function_exists('ma_has_withdrawal') && ma_legal_current();
}
function ma_auto_issues(){
    return [
        'payment'=>'Betaling niet bevestigd of referentie wijkt af.',
        'refund'=>'Geannuleerde betaling, terugbetaling of herroeping. Niet verzenden.',
        'no_credit'=>'Geen controleerbare netto bijschrijving voor deze betaling.',
        'invoice_credit'=>'Achteraf betalen is geautoriseerd, maar externe kostendekking ontbreekt. Niet verzenden.',
        'short'=>'Netto bijschrijving is te laag voor het volledige leveranciersbedrag.',
        'no_total'=>'Definitieve prijs inclusief alle artikelen, btw en bezorging ontbreekt.',
        'stock'=>'Voorraad, productkoppeling of productvrijgave controleren.',
        'shipping'=>'Bezorgadres of levering binnen de afgesproken termijn niet bevestigd.',
        'changed'=>'De order, betaling of offerte is sinds de eerste controle veranderd.',
        'duplicate'=>'Deze betaalreferentie hoort al bij een andere hoofdorder.',
        'existing'=>'Er bestaat al een leverancierstransactie. Alleen de status controleren.',
        'uncertain'=>'Er kan al een leveranciersorder zijn. Controleer Selfnamed en stuur niet opnieuw.',
        'connection'=>'Verbinding met de leverancier of een controlebron ontbreekt.',
        'missing_terms'=>'De bewaarde verkoopvoorwaarden ontbreken. Controleer de orderbevestiging.',
    ];
}
function ma_auto_issue($order,$why){
    if (!$order||!isset(ma_auto_issues()[$why]))return false;
    if ($order->get_meta('_ma_sale_issue')!==$why){
        $order->update_meta_data('_ma_sale_issue',$why);
        $order->save_meta_data();
        $order->add_order_note('MAUYI · '.ma_auto_issues()[$why],false);
        do_action('ma_sale_attention',(int)$order->get_id(),$why);
    }
    return false;
}
function ma_auto_clean($order){
    $key='ma_order_attention_'.absint($order->get_id());
    $existing=get_option($key);
    if ($existing && $existing===$order->get_meta('_ma_sale_issue'))delete_option($key);
    if(!$order->get_meta('_ma_sale_issue'))return;
    $order->delete_meta_data('_ma_sale_issue');$order->save_meta_data();
}
// MAUYI includes the Dutch standard service in the retail price. WooCommerce's
// free shipping method lacks the service metadata that the supplier reads.
// Pin it on new MAUYI orders only. An explicit different service is never changed.
function ma_nl_standard($order,$set=false){
    $items=array_values($order->get_shipping_methods());
    if(count($items)!==1)return false;
    $line=$items[0];
    $group=$line->get_meta('_selfnamed_method_shipping_group');
    if($line->get_method_id()!=='free_shipping'||(float)$line->get_total()!==0.0||(float)$line->get_total_tax()!==0.0)return false;
    if($set&&($group===''||$group===null)){
        $line->update_meta_data('_selfnamed_method_shipping_group','STANDARD');
        $group=$line->get_meta('_selfnamed_method_shipping_group');
    }
    return $group==='STANDARD';
}
add_action('woocommerce_checkout_create_order',static function($order){
    if(!$order->get_meta('_mauyi_sale_plan'))return;
    if(!ma_ship_fields($order)||!ma_nl_standard($order,true)){
        throw new Exception('Controleer je Nederlandse adres en de standaardbezorging. Er is niets afgeschreven.');
    }
},50);
function ma_auto_paid_object($order){
    $plan=$order->get_meta('_mauyi_sale_plan');
    if($plan==='full')return $order->has_status(['processing','completed']) && $order->get_meta('_awcdp_deposits_order_has_deposit')!=='yes' ? $order:false;
    if($plan!=='deposit')return false;
    $id=(int)$order->get_id();
    $parts=wc_get_orders(['type'=>'awcdp_payment','parent'=>$id,'status'=>'any','limit'=>-1,'orderby'=>'ID','order'=>'ASC']);
    if(count($parts)!==2)return false;
    $payments=[];
    $amount=(int)round(100*(float)$order->get_total());
    foreach($parts as $part){
        $kind=$part->get_meta('_awcdp_deposits_payment_type');
        if(!in_array($kind,['deposit','second_payment'],true)||isset($payments[$kind]))return false;
        $payments[$kind]=$part;
        if((int)$part->get_parent_id()!==$id||$part->get_currency()!=='EUR'||(float)$part->get_total_refunded()!==0.0
            ||$part->has_status(['refunded','cancelled','failed'])||(int)round(100*(float)$part->get_total())*2!==$amount)return false;
    }
    return $payments['deposit']->has_status(['processing','completed'])?$payments['deposit']:false;
}
function ma_mollie_checkout_evidence($order){
    $paid=ma_auto_paid_object($order);
    if(!$paid || !in_array($paid->get_payment_method(),['mollie_wc_gateway_ideal','mollie_wc_gateway_billink'],true))return false;
    $invoice=ma_invoice_purchase($paid);
    $tr=$paid->get_meta('_mollie_payment_id')?:$paid->get_transaction_id();
    $amount=(int)round(100*(float)$paid->get_total());
    $secret=(string)get_option('mollie-payments-for-woocommerce_live_api_key');
    if(!is_string($tr)||!preg_match('/^tr_[a-zA-Z0-9]{6,64}$/D',$tr)||!str_starts_with($secret,'live_'))return false;
    $res=wp_safe_remote_get('https://api.mollie.com/v2/payments/'.$tr,[
        'timeout'=>8,'redirection'=>0,'headers'=>['Authorization'=>'Bearer '.$secret,'Accept'=>'application/json']
    ]);
    if(is_wp_error($res)||wp_remote_retrieve_response_code($res)!==200)return false;
    $body=json_decode(wp_remote_retrieve_body($res),true);
    if(!is_array($body)||($body['id']??'')!==$tr||($body['mode']??'')!=='live'
        ||($body['method']??'')!==($invoice?'billink':'ideal')||($body['amount']['currency']??null)!=='EUR'
        ||(string)($body['metadata']['order_id']??'')!==(string)$paid->get_id()
        ||mauyi_money_cents($body['amount']['value']??'')!==$amount||$amount<=0)return false;
    if($invoice){
        // Authorization is not a payout. The native Mollie plugin captures only
        // after Selfnamed marks the parcel shipped. Never send a payment request.
        if(($body['status']??'')!=='authorized' || ($body['captureMode']??'')!=='manual' || empty($body['authorizedAt'])
            || $paid->get_meta('_mollie_authorized')!=='1' || (isset($body['expiresAt']) && strtotime((string)$body['expiresAt'])<=time()+60))return false;
    }elseif(($body['status']??'')!=='paid' || empty($body['paidAt']))return false;
    foreach(['amountRefunded','amountChargedBack'] as $key){
        if(isset($body[$key])&&(!is_array($body[$key])||($body[$key]['currency']??'')!=='EUR'
           ||!preg_match('/^0(?:\.0{1,2})?$/D',(string)($body[$key]['value']??''))))return false;
    }
    return ['transaction'=>$tr,'amount'=>$amount,'payment_order'=>(int)$paid->get_id(),'invoice'=>$invoice];
}
function ma_ship_fields($order){
    $address=$order->get_address('shipping');
    if(empty($address['address_1']) && get_option('woocommerce_ship_to_destination')==='billing_only')$address=$order->get_address('billing');
    if(!is_array($address) || ($address['country']??'')!=='NL')return false;
    foreach(['address_1','postcode','city','first_name','last_name'] as $field){
        if(!is_string($address[$field]??null)||trim($address[$field])==='')return false;
    }
    if(!preg_match('/^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/D',trim($address['postcode'])))return false;
    return $address;
}
function ma_fulfil_shape($order){
    $address=ma_ship_fields($order);
    if(!$address||!ma_nl_standard($order))return false;
    $list=[];
    foreach($order->get_items() as $item){
        $product=$item->get_product();
        if(!mauyi_supplier_product($product)||!$product->is_in_stock()||!$product->has_enough_stock($item->get_quantity()))return false;
        $list[(int)$product->get_meta('_selfnamed_product_id')]=(int)$item->get_quantity();
    }
    ksort($list);
    // The local proof binds to the destination and purchase. No customer fields need to leave this store for a price lookup.
    $key=hash_hmac('sha256',wp_json_encode([$order->get_id(),$address['country'],$address['city'],$address['postcode'],$address['address_1'],$address['address_2']??'',$address['first_name'],$address['last_name'],$order->get_billing_email(),$address['phone']??'','STANDARD',$list,$order->get_total()]),wp_salt('auth'));
    return ['order_id'=>(int)$order->get_id(),'basket'=>$list,'country'=>'NL','currency'=>'EUR','shipping'=>'STANDARD','snapshot'=>$key];
}
function ma_auto_valid_ref($ref){
    return is_string($ref)&&preg_match('/^[A-Za-z0-9_.:-]{3,110}$/D',$ref);
}
// Trusted server-side adapters supply reconciled bank data and the final locked supplier quote.
// A WooCommerce status, an estimated cost, or an arbitrary value from a form cannot satisfy these contracts.
function ma_auto_evidence($order){
    if(!ma_auto_active() || !$order || $order->get_parent_id() ||$order->get_meta('_mauyi_testorder')==='yes')return false;
    $id=(int)$order->get_id();
    if(!mauyi_fulfilment_paid($order)||ma_has_withdrawal($id))return ma_auto_issue($order,'refund');
    if($order->get_meta('_selfnamed_order_id'))return ma_auto_issue($order,'existing');
    if(!ma_ship_fields($order)||!ma_nl_standard($order))return ma_auto_issue($order,'shipping');
    if(!mauyi_order_matches($order)||!($shape=ma_fulfil_shape($order)))return ma_auto_issue($order,'stock');
    if(!class_exists('Selfnamed\Model\Orders_Sync')||!class_exists('Selfnamed\Model\Setup')||!(new Selfnamed\Model\Setup())->is_ready())return ma_auto_issue($order,'connection');
    $paid=ma_mollie_checkout_evidence($order);
    if(!$paid || $paid['amount']>mauyi_collected_cents($order))return ma_auto_issue($order,'payment');
    // For an invoice we require separate, credited third-party funds for this
    // order. A merchant card limit, future settlement or promise is not cash.
    $source=$paid['invoice']?'ma_invoice_prepaid_receipt':'ma_settled_receipt';
    $bank=apply_filters($source,null,$id,$paid['transaction'],$paid['amount']);
    if($paid['invoice'] && (!is_array($bank) || ($bank['source']??null)!=='external'
       || ($bank['merchant_advance_cents']??null)!==0 || ($bank['status']??'')!=='credited')){
        return ma_auto_issue($order,'invoice_credit');
    }
    // A correctly identified transfer still in transit is normal, not an incident.
    if(is_array($bank)&&($bank['order_id']??null)===$id&&($bank['transaction']??'')===$paid['transaction']
        &&($bank['gross']??null)===$paid['amount']&&($bank['currency']??'')==='EUR'&&($bank['status']??'')==='pending'
        &&ma_auto_valid_ref($bank['reference']??null)&&time()-$order->get_date_created()->getTimestamp()<2*DAY_IN_SECONDS){
        if($order->get_meta('_ma_sale_issue')==='no_credit')ma_auto_clean($order);
        return false;
    }
    if(!is_array($bank)||($bank['order_id']??null)!==$id||($bank['transaction']??null)!==$paid['transaction']
        ||($bank['gross']??null)!==$paid['amount']||($bank['currency']??'')!=='EUR'
        ||($bank['status']??'')!=='credited'||!is_int($bank['net']??null)||$bank['net']<1||$bank['net']>$paid['amount']
        ||!ma_auto_valid_ref($bank['reference']??null))return ma_auto_issue($order,'no_credit');
    $quote=apply_filters('ma_supplier_guaranteed_total',null,$shape);
    if(!is_array($quote)||($quote['snapshot']??'')!==$shape['snapshot']||($quote['order_id']??0)!==$id
       ||($quote['shipping']??null)!==$shape['shipping']||($quote['all_in']??null)!==true||($quote['currency']??'')!=='EUR'||($quote['guaranteed']??false)!==true
       ||!is_int($quote['total']??null)||$quote['total']<1||!is_int($quote['expires']??null)||$quote['expires']<=time()+45
       ||!ma_auto_valid_ref($quote['reference']??null))return ma_auto_issue($order,'no_total');
    if(($quote['available']??false)!==true)return ma_auto_issue($order,'stock');
    $start=$order->get_date_created();
    if(!$start||!is_int($quote['delivery_deadline']??null)||$quote['delivery_deadline']<=time()
       || $quote['delivery_deadline']>$start->getTimestamp()+30*DAY_IN_SECONDS)return ma_auto_issue($order,'shipping');
    if($bank['net']<$quote['total'])return ma_auto_issue($order,'short');
    $proof='auto-'.hash('sha256',wp_json_encode([$paid,$bank['reference'],$bank['net'],$shape['snapshot'],$quote['reference'],$quote['total']]));
    return ['evidence'=>$proof,'received_cents'=>$bank['net'],'cost_cents'=>$quote['total'],'transaction'=>$paid['transaction'],
        'snapshot'=>$shape['snapshot'],'expires'=>$quote['expires'],'basket'=>$shape['basket']];
}
function ma_auto_queue($id){
    if(!ma_auto_active()||!function_exists('as_enqueue_async_action'))return;
    $order=wc_get_order((int)$id);
    $failed_child=$order&&$order->get_parent_id()&&$order->has_status('failed');
    if($order&&$order->get_parent_id())$order=wc_get_order($order->get_parent_id());
    if(!$order||$order->get_type()!=='shop_order'||$order->get_meta('_mauyi_testorder')==='yes'||!$order->get_meta('_mauyi_sale_plan'))return;
    if($order->has_status('failed')||$failed_child){ma_auto_issue($order,'payment');return;}
    if(!mauyi_fulfilment_paid($order))return;
    if(!mauyi_order_matches($order)){ma_auto_issue($order,'stock');return;}
    if(!mauyi_fulfilment_capture($order->get_id()))return;
    as_enqueue_async_action('ma_verify_and_reserve',['order_id'=>(int)$order->get_id()],'mauyi',true);
}
add_action('woocommerce_payment_complete','ma_auto_queue',45);
add_action('woocommerce_order_status_changed','ma_auto_queue',45);
add_action('ma_sale_bank_credited','ma_auto_queue');
add_action('ma_sale_quote_changed','ma_auto_queue');
add_action('mauyi_reconcile_fulfilment',static function(){
    if(!ma_auto_active())return;
    global $wpdb;
    $ids=$wpdb->get_col("SELECT order_id FROM ".mauyi_jobs_table()." WHERE rehearsal=0 AND state='waiting'");
    foreach($ids as $id)ma_auto_queue((int)$id);
},30);
add_action('ma_verify_and_reserve','ma_verify_and_reserve');
function ma_verify_and_reserve($order_id){
    global $wpdb;
    if(!ma_auto_active())return;
    $id=absint($order_id);
    $table=mauyi_jobs_table();
    $job=$wpdb->get_row($wpdb->prepare("SELECT * FROM $table WHERE order_id=%d",$id));
    if(!$job||$job->state!=='waiting'||$job->rehearsal||$job->supplier_ref)return;
    $order=wc_get_order($id);
    if(!$order||!$order->get_meta('_mauyi_sale_plan'))return;
    try{$e=ma_auto_evidence($order);}catch(Throwable $error){ma_auto_issue($order,'connection');return;}
    if(!$e)return;
    $lock='ma_tr_owner_'.hash('sha256',$e['transaction']);
    if(!add_option($lock,(string)$id,'','no')&&(string)get_option($lock)!==(string)$id){ma_auto_issue($order,'duplicate');return;}
    $won=$wpdb->update($table,['state'=>'reserved','evidence'=>$e['evidence'],'received_cents'=>$e['received_cents'],
        'cost_cents'=>$e['cost_cents'],'updated_at'=>current_time('mysql',true)],
        ['order_id'=>$id,'state'=>'waiting','rehearsal'=>0,'supplier_ref'=>null,'evidence'=>$job->evidence]);
    if($won!==1)return;
    ma_auto_clean($order);
    as_enqueue_async_action('mauyi_dispatch_reserved',['order_id'=>$id],'mauyi',true);
}

// Second, independent check just before the single atomic claim.
function ma_auto_recheck($order,$row){
    $auto=str_starts_with((string)$row->evidence,'auto-');
    if(!$auto&&!ma_auto_mode())return true;
    if(!$auto||!ma_auto_active())return false;
    try{$e=ma_auto_evidence($order);}catch(Throwable $error){return ma_auto_issue($order,'connection');}
    if(!$e)return false;
    if((int)$row->cost_cents!==$e['cost_cents']||(int)$row->received_cents!==$e['received_cents']
        ||!hash_equals($row->evidence,$e['evidence'])
        ||(string)get_option('ma_tr_owner_'.hash('sha256',$e['transaction']))!==(string)$order->get_id()){
        return ma_auto_issue($order,'changed');
    }
    return $e;
}
function ma_only_keys($item,$keys){
    return is_array($item)&&!array_diff(array_keys($item),$keys);
}
function ma_supplier_payload_check($body,$order,$evidence){
    if(!is_array($body)||($body['shippingGroup']??null)!=='STANDARD'||!ma_only_keys($body,['invoice','orderItems','shippingGroup'])||!is_array($body['orderItems']??null))return false;
    $inv=$body['invoice']??null;
    if(!ma_only_keys($inv,['orderNr','orderDate','items','buyer','merchant','shippingAddress','billingAddress','subtotalNet',
        'shippingPriceNet','shippingTaxPrice','grandTotalNet','taxRate','taxPrice','grandTotal','currency','shippingMethodTitle','paymentMethodTitle']))return false;
    if((string)($inv['orderNr']??'')!==(string)$order->get_id()||($inv['currency']??null)!=='EUR'
        ||!is_numeric($inv['grandTotal']??null)||(int)round(100*(float)$inv['grandTotal'])!==(int)round(100*(float)$order->get_total()))return false;
    if(!ma_only_keys($inv['buyer']??null,['firstName','lastName','email','phone'])
       ||!ma_only_keys($inv['merchant']??null,['name','country','city','street','streetNo','flatNo','zip','vatNr','regNr','phone','email']))return false;
    $addr=ma_ship_fields($order);
    if(!$addr)return false;
    foreach(['shippingAddress','billingAddress'] as $name){
        $address=$inv[$name]??null;
        if(!ma_only_keys($address,['country','city','street','streetNo','flatNo','zip','phone','stateRegion'])
            ||($address['country']??'')!=='NL'||trim($address['zip']??'')!==trim($addr['postcode'])
            ||trim($address['city']??'')!==trim($addr['city'])
            ||trim($address['street']??'')!==trim($addr['address_1'].' '.($addr['address_2']??'')))return false;
    }
    if(!hash_equals((string)$order->get_billing_email(),(string)($inv['buyer']['email']??'')))return false;
    if(!is_array($inv['items']??null)||count($inv['items'])!==count($body['orderItems']))return false;
    foreach($inv['items'] as $line)if(!ma_only_keys($line,['productTitle','quantity','itemPrice','itemDiscount','itemDiscountPrice','totalPrice','weight','volume']))return false;
    $list=[];
    foreach($body['orderItems'] as $line){
        if(!ma_only_keys($line,['productId','quantity']))return false;
        $sku=(int)($line['productId']??0);
        if($sku<1||isset($list[$sku])||!is_numeric($line['quantity']??null)||(float)$line['quantity']!==(float)(int)$line['quantity'])return false;
        $list[$sku]=(int)$line['quantity'];
    }
    ksort($list);
    $shape=ma_fulfil_shape($order);
    if(!$shape||$list!==$shape['basket']||ma_has_withdrawal((int)$order->get_id())||!mauyi_fulfilment_paid($order)
        ||$order->get_meta('_selfnamed_order_id')||!mauyi_order_matches($order))return false;
    if(!is_array($evidence))return !ma_auto_mode();
    if(!ma_auto_active()||$evidence['expires']<=time()+30||$shape['snapshot']!==$evidence['snapshot'])return false;
    $paid=ma_auto_paid_object($order);
    return $paid&&($paid->get_meta('_mollie_payment_id')?:$paid->get_transaction_id())===$evidence['transaction']
        &&mauyi_verified_coverage((object)$evidence,mauyi_collected_cents($order));
}
add_action('woocommerce_after_order_object_save',static function($order){
    if(!ma_auto_active()||$order->get_type()!=='shop_order'||$order->get_meta('_mauyi_testorder')==='yes')return;
    if(in_array($order->get_meta('_selfnamed_order_status'),['CANCELLED','ERROR','FAILED','NOT_SYNCED'],true))ma_auto_issue($order,'uncertain');
},35);
add_action('ma_sale_attention',static function($id,$why){
    if (!absint($id)||!isset(ma_auto_issues()[$why]))return;
    // Private business exception list, no customer details and no automatic email.
    $key='ma_order_attention_'.absint($id);
    if(get_option($key)!==$why)update_option($key,$why,false);
},10,2);

/** Report failed attempts too, including those that do not yet have a fulfilment row.
 * Store only the ID and a closed set of reason codes. A private admin notice replaces
 * external notifications for this staging version.
 */
add_action('admin_notices',static function(){
    if(!current_user_can('manage_woocommerce')||!function_exists('wc_get_order'))return;
    $screen=get_current_screen();
    if(!$screen||(!str_contains($screen->id,'woocommerce')&&!in_array($screen->id,['dashboard','shop_order','edit-shop_order'],true)))return;
    global $wpdb;
    $prefix='ma_order_attention_';
    $rows=$wpdb->get_results($wpdb->prepare("SELECT option_name,option_value FROM {$wpdb->options} WHERE option_name LIKE %s ORDER BY option_id DESC LIMIT 15",$wpdb->esc_like($prefix).'%'));
    $lines=[];
    foreach((array)$rows as $record){
        $id=substr($record->option_name,strlen($prefix));
        $reason=$record->option_value;
        if(!ctype_digit($id)||!isset(ma_auto_issues()[$reason]))continue;
        $order=wc_get_order((int)$id);
        if(!$order||$order->get_meta('_mauyi_testorder')==='yes'||$order->get_parent_id())continue;
        if($reason==='missing_terms'?$order->get_meta('_mauyi_missing_terms')!=='yes':$order->get_meta('_ma_sale_issue')!==$reason)continue;
        $lines[]='<li><a href="'.esc_url($order->get_edit_order_url()).'">Bestelling '.(int)$id.'</a> · '.esc_html(ma_auto_issues()[$reason]).'</li>';
    }
    if($lines)echo '<div class="notice notice-warning"><p><strong>MAUYI · Controle nodig</strong></p><ul>'.implode('',$lines).'</ul></div>';
});
add_action('woocommerce_delete_order',static function($id){
    if(absint($id))delete_option('ma_order_attention_'.absint($id));
});

// New orders must have two usable, single-total routes. A switch on the
// storefront alone never opens the checkout or reclassifies existing orders.
function ma_checkout_methods_ok($gateways){
    foreach(['mollie_wc_gateway_ideal','mollie_wc_gateway_billink'] as $id){
        if(!isset($gateways[$id]) || $gateways[$id]->enabled!=='yes')return false;
        $settings=get_option($id.'_settings',[]);
        if(!in_array($settings['payment_surcharge']??'no_fee',['no_fee',''],true))return false;
    }
    return true;
}
function ma_checkout_services_ready(){
    return ma_auto_active() && has_filter('ma_settled_receipt') && has_filter('ma_supplier_guaranteed_total')
        && has_filter('ma_invoice_prepaid_receipt') && class_exists('Selfnamed\Model\Setup')
        && class_exists('Selfnamed\Model\Orders_Sync') && (new Selfnamed\Model\Setup())->is_ready()
        && function_exists('as_enqueue_async_action');
}
function ma_can_take_orders(){
    if(!function_exists('mauyi_is_open') || !mauyi_is_open() || !function_exists('WC'))return false;
    try{
       if(!ma_checkout_services_ready() || !ma_checkout_methods_ok(WC()->payment_gateways()->payment_gateways()))return false;
       $p=wc_get_product(wc_get_product_id_by_sku('MAU-JELLY-30'));
       return $p && mauyi_supplier_product($p) && $p->is_purchasable() && $p->is_in_stock()
          && $p->has_enough_stock(1) && (float)$p->get_regular_price()===52.0;
    } catch (Throwable $unavailable){return false;}
}
function ma_single_checkout_possible(){
    if(wp_get_environment_type()!=='production')return true;
    return ma_can_take_orders() && ma_checkout_methods_ok(WC()->payment_gateways()->get_available_payment_gateways());
}
add_action('woocommerce_checkout_process',static function(){
    if(!ma_single_checkout_possible())wc_add_notice('Bestellen is tijdelijk niet mogelijk. Er is niets afgeschreven.','error');
},1);
add_action('woocommerce_checkout_create_order',static function($order){
    if(wp_get_environment_type()!=='production')return;
    if(!ma_single_checkout_possible() || !in_array($order->get_payment_method(),['mollie_wc_gateway_ideal','mollie_wc_gateway_billink'],true)
        || (float)$order->get_total_fees()!==0.0 || $order->get_meta('_awcdp_deposits_order_has_deposit')==='yes'){
        throw new Exception('De gekozen betaalwijze is niet beschikbaar. Er is niets afgeschreven.');
    }
},99);
add_filter('woocommerce_email_enabled_new_order',static function($enabled,$order){
    if(!$enabled || !ma_auto_active() || !ma_sale_parent($order))return $enabled;
    return $order->get_meta('_mauyi_testorder')==='yes'?$enabled:false;
},200,2);

// In production also cover a cached checkout, the order-pay retry form and stores
// with extra enabled methods. A failed payment must never create a second order.
function ma_single_allowed_methods($gateways,$retry=null){
    if(!is_array($gateways) || !ma_checkout_methods_ok($gateways))return [];
    if($retry){
        if($retry->get_type()!=='shop_order'||$retry->get_parent_id()||$retry->get_meta('_mauyi_testorder')==='yes'
           || $retry->get_meta('_mauyi_sale_plan')!=='full'|| $retry->get_meta('_awcdp_deposits_order_has_deposit')==='yes'
           || !$retry->has_status(['failed','pending']) || $retry->get_meta('_selfnamed_order_id')
           || $retry->get_meta('_mollie_authorized')==='1' || (float)$retry->get_total_refunded()!==0.0
           || $retry->get_currency()!=='EUR'||!empty($retry->get_fees())||!mauyi_order_matches($retry)
           || ma_has_withdrawal($retry->get_id()))return [];
    }
    return array_intersect_key($gateways,['mollie_wc_gateway_ideal'=>1,'mollie_wc_gateway_billink'=>1]);
}
add_filter('woocommerce_available_payment_gateways',static function($methods){
    if(wp_get_environment_type()!=='production' || (is_admin()&&!wp_doing_ajax()))return $methods;
    $retryId=absint(get_query_var('order-pay'));
    $retry=$retryId?wc_get_order($retryId):null;
    // Keep an unrelated historic installment claim on its own validated path.
    if($retry&&$retry->get_parent_id()&&$retry->get_type()==='awcdp_payment')return $methods;
    if(($retryId&&!$retry)||!ma_can_take_orders())return [];
    return ma_single_allowed_methods($methods,$retry);
},999,1);
