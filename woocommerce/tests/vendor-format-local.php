<?php
/** After a fresh, isolated CLI boot with WC and the MAUYI pack functions.
 * No sync, create-order or payment methods are called. Exercise the installed
 * Selfnamed conversion with in-memory WooCommerce objects and no network.
 */
if (PHP_SAPI!=='cli'||!defined('ABSPATH')||wp_get_environment_type()!=='local'||!defined('WP_HTTP_BLOCK_EXTERNAL')||!WP_HTTP_BLOCK_EXTERNAL)exit(1);
function ma_format_check($ok,$msg){if(!$ok)throw new RuntimeException($msg);}
$fail=static function(){throw new RuntimeException('Prohibited operation for formatting test');};
foreach(['pre_wp_mail','woocommerce_before_order_object_save','woocommerce_before_order_item_object_save','woocommerce_before_product_object_save'] as $hook)add_filter($hook,$fail,-999999);
$intercepted=0;
add_filter('pre_http_request',static function($value,$args,$url)use(&$intercepted){
    ma_format_check(($args['method']??'')==='GET' && preg_match('~^https://fixture\.invalid/products/(310278|314057|314056)$~D',$url),'Only mocked product reads permitted');
    $intercepted++;
    return ['headers'=>[],'body'=>'{"weight":1,"volume":1}','response'=>['code'=>200,'message'=>'OK'],'cookies'=>[]];
},PHP_INT_MAX,3);
add_filter('pre_option_selfnamed_api_url',static fn()=>'https://fixture.invalid');
add_filter('pre_option_selfnamed_api_key',static fn()=>'local-synthetic-only');
add_filter('pre_option__selfnamed_billing_information',static fn()=>serialize(['name'=>'Oefenwinkel','country'=>'NL','city'=>'Teststad','street'=>'Voorbeeldstraat','streetNo'=>'1','flatNo'=>'','zip'=>'1234 ZZ','phone'=>'0000','email'=>'winkel@example.invalid','vatNr'=>'','regNr'=>'']));
foreach(['setup','api','orders-sync'] as $part)require_once WP_PLUGIN_DIR.'/selfnamed-cosmetics-on-demand/src/Model/class-'.$part.'.php';
$adapter=new Selfnamed\Model\Orders_Sync();
$convert=new ReflectionMethod($adapter,'convert_to_selfnamed_format');
$checked=0;
foreach(array_keys(MAUYI_JELLY_PACKS) as $pack)foreach(array_keys(MAUYI_ADDONS) as $extras){
    $o=new class extends WC_Order {
        public function get_total_refunded(){return 0;}
    };
    $o->set_status('processing');$o->set_currency('EUR');$o->set_date_created(time());
    $addr=['first_name'=>'Robin','last_name'=>'Voorbeeld','email'=>'test@example.invalid','phone'=>'0000','country'=>'NL','city'=>'Teststad','postcode'=>'1234 ZZ','address_1'=>'Fictieve straat 1','address_2'=>''];
    $o->set_address($addr,'billing');$o->set_address($addr,'shipping');
    $o->update_meta_data('_mauyi_pack',$pack);$o->update_meta_data('_mauyi_extras',$extras);
    $o->update_meta_data('_mauyi_herkomst','bron-niet-delen');
    $o->set_customer_note('vrije-tekst-niet-delen');
    $shipping=new WC_Order_Item_Shipping();
    $shipping->set_method_id('free_shipping');$shipping->set_method_title('Bezorging inbegrepen');$shipping->set_total(0);
    $o->add_item($shipping);
    ma_format_check(!ma_nl_standard($o)&&ma_nl_standard($o,true),'Only the included standard service can be selected');
    $o->set_total(mauyi_basket_total($pack,$extras));
    foreach(mauyi_basket($pack,$extras) as $sku=>$line){
        $p=new WC_Product_Simple();
        $p->set_name($sku);
        $p->set_price($line['unit']);
        $p->set_sku($sku);
        $p->update_meta_data('_selfnamed_product_id',MAUYI_PRODUCTS[$sku]['supplier']);
        $item=new class extends WC_Order_Item_Product {
            public $fixture;
            public function get_product(){return $this->fixture;}
        };
        $item->fixture=$p;$item->set_name($sku);$item->set_quantity($line['quantity']);
        $item->set_subtotal($line['unit']*$line['quantity']);$item->set_total($line['unit']*$line['quantity']);$o->add_item($item);
    }
    $data=$convert->invoke($adapter,$o);
    ma_format_check(is_array($data)&&$data['shippingGroup']==='STANDARD','Conversion or standard shipping failed');
    unset($data['id']);
    ma_format_check(!str_contains(wp_json_encode($data),'niet-delen'),'Marketing parameter or customer note exposed');
    ma_format_check(ma_supplier_payload_check($data,$o,false),'Rejected actual vendor format for '.$pack.' '.$extras);
    $data['invoice']['buyer']['campaign']='restricted';
    ma_format_check(!ma_supplier_payload_check($data,$o,false),'Unauthorised extra field');
    ma_format_check(!$o->get_id()&&!$p->get_id()&&!$item->get_id(),'No stored products or orders');
    $checked++;
}
ma_format_check($checked===12&&$intercepted===24,'Expected twelve baskets and 24 mocked SKU lookups');
echo "PASS Selfnamed WooCommerce formatter · 12/12 selections and 24 simulated local product lookups. Marketing source and free text excluded. 12/12 excess fields stopped. No external traffic or vendor order.\n";
