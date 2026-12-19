<?php
/** Plugin Name: MAUYI Consumentenkoop */
defined('ABSPATH') || exit;

function ma_legal_shop() {
    static $data;
    if ($data===null) {
        $file = __DIR__.'/ma-shop.json';
        $data = is_readable($file) ? (json_decode((string)file_get_contents($file),true) ?: []) : [];
    }
    return $data;
}
// Fill empty WooCommerce store fields only. An explicit merchant edit must never be overwritten.
foreach(['woocommerce_store_address'=>'street','woocommerce_store_postcode'=>'postal','woocommerce_store_city'=>'city'] as $name=>$field){
    foreach(['option_','default_option_'] as $prefix){
        add_filter($prefix.$name,static function($current)use($field){
            return is_string($current)&&trim($current)!==''?$current:(ma_legal_shop()[$field]??$current);
        },20);
    }
}
unset($name,$field,$prefix);
function ma_terms_path($revision) {
    if (!is_string($revision) || !preg_match('/^\d{4}-\d{2}-\d{2}\.\d+$/D',$revision)) return '';
    return __DIR__.'/voorwaarden/MAUYI-verkoopvoorwaarden-'.$revision.'.txt';
}
function ma_legal_current() {
    $s=ma_legal_shop();
    foreach (['returnAddress','location','owner','email','vat','phone','trader','kvk','version','contact'] as $name)
        if (!is_string($s[$name]??null) || trim($s[$name])==='') return false;
    $path=ma_terms_path($s['version']);
    if (!$path || !is_readable($path)) return false;
    $terms=(string)file_get_contents($path);
    if(!hash_equals((string)($s['termsSha256']??''),hash('sha256',$terms)))return false;
    foreach (['returnAddress','location','owner','vat','phone','kvk','contact'] as $k) if (!str_contains($terms,$s[$k])) return false;
    return str_contains($terms,'Modelformulier voor herroeping') && str_contains($terms,'iDEAL') && str_contains($terms,'Klarna') && str_contains($terms,'in één keer') && str_contains($terms,'na ontvangst') && !str_contains($terms,'50% bij bestelling');
}
function ma_shop_line(){
    $s=ma_legal_shop();
    if (!$s) return '';
    return $s['owner'].' handelt onder de naam '.$s['trader'].' (eenmanszaak). KVK '.$s['kvk'].' · btw-id '.$s['vat'].'. Voor post en klachten kun je ons bereiken op '.$s['location'].', Nederland. '.$s['phone'].' · '.$s['contact'].' · '.$s['email'];
}
function ma_shipping_line() {
    $s=ma_legal_shop();
    if (!$s || empty($s['returnAddress'])) return 'De Nederlandse retourlocatie moet nog worden bevestigd.';
    return 'Selfnamed verzendt vanuit Letland. Reken op circa zes werkdagen vanaf verwerking, uiterlijk 30 dagen na de koop. Je hebt 14 dagen bedenktijd vanaf de dag na ontvangst. Je kunt terugsturen naar Clamz, '.$s['returnAddress'].', Nederland. Je betaalt bij een gewone retour de directe portokosten van je vervoerder. Bij een fout of gebrek betalen wij.';
}

// Save a pointer to the exact file accepted at checkout. Reissues never silently swap versions.
add_action('woocommerce_checkout_create_order', static function ($order) {
    if (!ma_legal_current()) throw new Exception('De verkoopvoorwaarden zijn momenteel niet beschikbaar. Er wordt niets afgeschreven.');
    $version=ma_legal_shop()['version'];
    $order->update_meta_data('_mauyi_sale_terms',$version);
    $order->update_meta_data('_mauyi_sale_terms_hash',hash_file('sha256',ma_terms_path($version)));
    $line=mauyi_current_line();
    if ($line && !empty($line['awcdp_deposit']['enable'])) throw new Exception('Kies je serum opnieuw. Er is niets afgeschreven.');
    if ($line || $order->get_meta('_ma_collection_ids')) $order->update_meta_data('_mauyi_sale_plan','full');
}, 45);
add_filter('pre_option_woocommerce_order_attribution_enabled',static fn()=>'no');
add_filter('pre_option_woocommerce_feature_order_attribution_enabled',static fn()=>'no');
add_action('woocommerce_review_order_before_submit', 'ma_pre_order_info', 16);
function ma_pre_order_info(){
    $shop=ma_legal_shop();
    echo '<div class="ma-order-rights">';
    echo '<p><strong>Je koopt bij Clamz.</strong> Selfnamed verzendt vanuit Letland. Circa 6 werkdagen vanaf verwerking, uiterlijk 30 dagen na aankoop.</p>';
    echo '<p>14 dagen bedenktijd na ontvangst. Retour naar Clamz, '.esc_html($shop['returnAddress']).', Nederland. Bij een gewone retour betaal je de porto.</p>';
    echo '<details><summary>Gegevens van de verkoper</summary><p>'.esc_html(ma_shop_line()).'</p></details>';
    echo '<p><a href="https://mauyi.nl/verkoopvoorwaarden.txt" download>Voorwaarden en modelformulier</a> · <a href="https://mauyi.nl/herroepen" target="_blank" rel="noopener noreferrer">Aankoop herroepen</a></p></div>';
}
function ma_sale_parent($order) {
    if (!is_object($order)||!method_exists($order,'get_parent_id')) return false;
    if ($order->get_parent_id()) $order=wc_get_order($order->get_parent_id());
    return $order && $order->get_type()==='shop_order' && $order->get_meta('_mauyi_sale_terms') ? $order : false;
}
function ma_sale_confirmation($id){
    return in_array($id,['awcdp_deposit_paid','customer_processing_order','customer_on_hold_order','customer_completed_order','customer_invoice'],true);
}
function ma_sale_attachments($attachments,$id,$order){
    if (!ma_sale_confirmation($id) || !($root=ma_sale_parent($order))) return $attachments;
    $file=ma_terms_path($root->get_meta('_mauyi_sale_terms'));
    if ($file && is_readable($file) && hash_equals((string)$root->get_meta('_mauyi_sale_terms_hash'),hash_file('sha256',$file))) {
        if (!in_array($file,$attachments,true)) $attachments[]=$file;
    } else {
        $root->update_meta_data('_mauyi_missing_terms','yes');
        $root->save_meta_data();
        do_action('ma_sale_attention',$root->get_id(),'missing_terms');
    }
    return $attachments;
}
add_filter('woocommerce_email_attachments','ma_sale_attachments',20,3);
function ma_sale_email_legal($order,$admin,$plain=false,$email=null){
    if ($admin||!ma_sale_parent($order)||!ma_sale_confirmation($email->id??'')) return;
    $title=!ma_is_balance_confirmation($order,$email) && in_array($email->id,['awcdp_deposit_paid','customer_processing_order'],true) ?
        'We aanvaarden je bestelling. Bewaar deze bevestiging.' : 'Informatie over je aankoop';
    $urls=['Aankoop herroepen'=>'herroepen','Retour en garantie'=>'retourbeleid','Privacy'=>'privacy'];
    if ($plain) {
        echo "\n".$title."\n".ma_shop_line()."\n".ma_shipping_line()."\n";
        foreach ($urls as $name=>$url) echo $name." · https://mauyi.nl/".$url."\n";
        return;
    }
    echo '<div style="font-size:14px;line-height:1.55;padding:14px 0"><p><strong>'.esc_html($title).'</strong></p><p>'.esc_html(ma_shop_line()).'</p><p>'.esc_html(ma_shipping_line()).'</p><p>';
    foreach ($urls as $name=>$url) echo '<a href="https://mauyi.nl/'.$url.'">'.esc_html($name).'</a> &nbsp; ';
    echo '</p></div>';
}
add_action('woocommerce_email_after_order_table','ma_sale_email_legal',18,4);

// The stock AWCDP template requests the balance at deposit time, and its text
// variant omits the email argument on the order table hook. Only replace this
// receipt for a tagged MAUYI purchase. The future instalment stays payable
// through the existing WooCommerce payment request after confirmed delivery.
function ma_is_deposit_confirmation($order,$email){
    return ($email->id??'')==='awcdp_deposit_paid' && ma_sale_parent($order)
        && $order->get_meta('_mauyi_sale_plan')==='deposit';
}
add_filter('wc_get_template',static function($file,$name,$args){
    if (!in_array($name,['emails/customer-order-deposit-paid.php','emails/plain/customer-order-deposit-paid.php'],true)
         || !ma_is_deposit_confirmation($args['order']??null,$args['email']??null)) return $file;
    return __DIR__.'/templates/aanbetaling.php';
},30,3);
add_filter('awcdp_email_show_partial_payments_summary',static function($hide,$order,$email,$admin){
    return $hide || (!$admin && (ma_is_deposit_confirmation($order,$email)||ma_is_balance_confirmation($order,$email)));
},10,4);

// Selfnamed marks a processing order "completed" just before it saves tracking.
// The dispatch note already supplies the shipping confirmation. For split sales
// a verified final payment gets its own receipt, never another acceptance email.
function ma_sale_delivery_record($order){
    if (!function_exists('mauyi_jobs_table') || !$order || $order->get_type()!=='shop_order'
        || !$order->get_meta('_mauyi_sale_terms') || !($ref=$order->get_meta('_selfnamed_order_id')))return false;
    global $wpdb;
    $row=$wpdb->get_row($wpdb->prepare("SELECT state, supplier_ref, rehearsal FROM ".mauyi_jobs_table()." WHERE order_id=%d",$order->get_id()));
    return $row && !(int)$row->rehearsal && (string)$row->supplier_ref===(string)$ref ? $row->state : false;
}
function ma_sale_balance_ready($order){
    if (!$order || $order->get_meta('_mauyi_sale_plan')!=='deposit' || !$order->has_status('partially-paid')
        || (float)$order->get_total_refunded()!==0.0 || !function_exists('ma_has_withdrawal')
        || ma_has_withdrawal($order->get_id()) || ma_sale_delivery_record($order)!=='delivered')return false;
    return function_exists('mauyi_collected_cents') && mauyi_collected_cents($order)*2===(int)round(100*(float)$order->get_total());
}
add_filter('woocommerce_order_needs_payment',static function($needs,$order){
    if(!$needs || !is_object($order))return $needs;
    $parent=$order->get_type()==='shop_order' && $order->has_status('partially-paid');
    $balance=$order->get_type()==='awcdp_payment' && $order->get_meta('_awcdp_deposits_payment_type')==='second_payment';
    if(!$parent && !$balance)return $needs;
    $root=ma_sale_parent($order);
    if(!$root || $root->get_meta('_mauyi_testorder')==='yes')return $needs;
    if(!ma_sale_balance_ready($root))return false;
    return $parent || ($order->get_currency()==='EUR' && (float)$order->get_total_refunded()===0.0
       && (int)round(100*(float)$order->get_total())*2===(int)round(100*(float)$root->get_total()));
},10000,2);
function ma_sale_balance_received($order){
    return $order && $order->get_type()==='shop_order' && $order->get_meta('_mauyi_sale_plan')==='deposit'
        && $order->get_meta('_awcdp_deposits_second_payment_paid')==='yes'
        && ma_sale_delivery_record($order)==='delivered' && (float)$order->get_total_refunded()===0.0
        && mauyi_collected_cents($order)===(int)round(100*(float)$order->get_total());
}
add_filter('awcdp_deposits_order_fully_paid_status',static function($status,$id){
    return ma_sale_balance_received(wc_get_order($id))?'completed':$status;
},50,2);
add_filter('woocommerce_email_enabled_customer_completed_order',static function($enabled,$order){
    if(!$enabled || !($order instanceof WC_Order) || !ma_sale_delivery_record($order))return $enabled;
    return ma_sale_balance_received($order);
},10000,2);
function ma_is_balance_confirmation($order,$email){
    return in_array($email->id??'',['customer_processing_order','customer_completed_order'],true)
        && ma_sale_balance_received($order);
}
add_filter('wc_get_template',static function($file,$name,$args){
    if (!in_array($name,['emails/customer-completed-order.php','emails/plain/customer-completed-order.php',
        'emails/customer-processing-order.php','emails/plain/customer-processing-order.php'],true)
        || !ma_is_balance_confirmation($args['order']??null,$args['email']??null))return $file;
    return __DIR__.'/templates/aanbetaling.php';
},30,3);

add_filter('woocommerce_get_order_item_totals',static function($rows,$order){
    if (!is_array($rows) || !isset($rows['second_payment']) || !ma_sale_balance_received($order))return $rows;
    if(isset($rows['deposit_amount']))$rows['deposit_amount']['label']='Aanbetaling ontvangen';
    $rows['second_payment']['label']='Restbetaling ontvangen';
    return $rows;
},1100,2);

function ma_invoice_purchase($order){
    return is_object($order) && method_exists($order,'get_payment_method')
        && in_array($order->get_payment_method(),['woocommerce_payments_klarna','mollie_wc_gateway_billink'],true) && $order->get_meta('_mauyi_sale_plan')==='full';
}
function ma_invoice_information($order){
    if($order->get_payment_method()==='woocommerce_payments_klarna')return 'Je hebt voor Klarna gekozen. Volg de betaalinstructies en de termijn die Klarna je geeft.';
    return 'Je betaalt €'.number_format((float)$order->get_total(),2,',','.').' in één keer aan Billink. Na verzending krijg je de factuur van Billink. Betaal binnen 14 dagen volgens de factuur.';
}
add_action('woocommerce_email_before_order_table',static function($order,$admin,$plain=false,$email=null){
    if ($admin || ($email->id??'')!=='customer_processing_order' || !ma_invoice_purchase($order))return;
    $copy=ma_invoice_information($order);
    echo $plain ? "\n".$copy."\n" : '<p>'.esc_html($copy).'</p>';
},6,4);
// Only displayed in the panel of the actual invoice method, never as a standalone promotion.
add_filter('woocommerce_gateway_description',static function($copy,$id){
    if($id!=='mollie_wc_gateway_billink' || !is_checkout() || is_order_received_page())return $copy;
    $info='Na akkoord van Billink krijg je bij verzending één factuur. Betaal binnen 14 dagen aan Billink. '
        .'<a href="https://www.billink.nl/gebruikersvoorwaarden" target="_blank" rel="noopener noreferrer">Voorwaarden</a> · '
        .'<a href="https://www.billink.nl/privacy-statement" target="_blank" rel="noopener noreferrer">Privacy bij Billink</a>';
    return ($copy?wp_kses_post($copy).'<br>':'').$info;
},30,2);
