<?php
// Run with wp eval-file on this dedicated shop, after activating the three shop plugins.
$options = [
    'blog_public'=>'0','timezone_string'=>'Europe/Amsterdam','woocommerce_currency'=>'EUR',
    'woocommerce_default_country'=>'NL','woocommerce_allowed_countries'=>'specific',
    'woocommerce_specific_allowed_countries'=>['NL'],'woocommerce_ship_to_countries'=>'specific',
    'woocommerce_specific_ship_to_countries'=>['NL'],'woocommerce_ship_to_destination'=>'billing_only',
    'woocommerce_default_customer_address'=>'base','woocommerce_enable_guest_checkout'=>'yes',
    'woocommerce_enable_signup_and_login_from_checkout'=>'no','woocommerce_checkout_phone_field'=>'required','woocommerce_enable_coupons'=>'no',
    'woocommerce_calc_taxes'=>'yes','woocommerce_prices_include_tax'=>'yes',
    'woocommerce_tax_display_shop'=>'incl','woocommerce_tax_display_cart'=>'incl',
    'woocommerce_price_decimal_sep'=>',','woocommerce_price_thousand_sep'=>'.',
    'woocommerce_checkout_privacy_policy_text'=>'We gebruiken je gegevens om je bestelling te verwerken. Lees ons privacybeleid op mauyi.nl/privacy.',
    'woocommerce_coming_soon'=>'no','woocommerce_shop_pages_only'=>'no',
    'woocommerce_enable_reviews'=>'no','woocommerce_enable_order_comments'=>'no',
    'mollie-payments-for-woocommerce_test_mode_enabled'=>'yes',
    'woocommerce_mollie_wc_gateway_ideal_settings'=>['enabled'=>'yes','title'=>'iDEAL | Wero'],
];
foreach ($options as $key=>$value) update_option($key,$value);
foreach (['checkout'=>['Afrekenen','[woocommerce_checkout]'],'cart'=>['Winkelmand','[woocommerce_cart]'],'myaccount'=>['Mijn account','[woocommerce_my_account]']] as $type=>$fields) {
    $id=wc_get_page_id($type);
    $data=['post_title'=>$fields[0],'post_name'=>sanitize_title($fields[0]),'post_content'=>$fields[1],'post_type'=>'page','post_status'=>'publish'];
    if ($id>0) $data['ID']=$id;
    $id=wp_insert_post($data); update_option('woocommerce_'.$type.'_page_id',$id);
}
global $wpdb;
if (!$wpdb->get_var("SELECT tax_rate_id FROM {$wpdb->prefix}woocommerce_tax_rates WHERE tax_rate_country='NL' AND tax_rate_class='' LIMIT 1")) {
    WC_Tax::_insert_tax_rate(['tax_rate_country'=>'NL','tax_rate'=>'21.0000','tax_rate_name'=>'btw','tax_rate_priority'=>1,'tax_rate_shipping'=>1,'tax_rate_class'=>'']);
}
if (!WC_Shipping_Zones::get_zones()) {
    $zone=new WC_Shipping_Zone();$zone->set_zone_name('Nederland');$zone->add_location('NL','country');$zone->save();
    $instance=$zone->add_shipping_method('free_shipping');update_option('woocommerce_free_shipping_'.$instance.'_settings',['title'=>'Bezorging inbegrepen','requires'=>'']);
}
$id=wc_get_product_id_by_sku('MAU-JELLY-30'); $product=$id?wc_get_product($id):new WC_Product_Simple();
$product->set_name('MAUYI Jelly Serum');$product->set_slug('jelly-serum');$product->set_sku('MAU-JELLY-30');
$product->set_regular_price('52');$product->set_price('52');$product->set_sold_individually(true);$product->set_status('publish');
$product->set_short_description('<p>Een licht gelserum met prebiotica, hyaluronzuur en Sodium PCA. Glazen flacon van 30 ml, geproduceerd in Letland. Bevat alcohol en parfum.</p><p>€52 inclusief btw en bezorging binnen Nederland. Kies €26 vooraf en €26 na levering, of betaal het volledige bedrag ineens.</p><p>Na bijschrijving en vrijgave bij de leverancier duurt verwerking en bezorging doorgaans zes werkdagen.</p>');
$product->set_tax_status('taxable');$product->set_reviews_allowed(false);$product->save();
$config=(array)get_option('awcdp_general_settings',[]);update_option('awcdp_general_settings',array_merge($config,['enable_deposits'=>1,'deposit_type'=>'fixed','deposit_amount'=>26,'force_deposit'=>0,'require_login'=>0]));
update_post_meta($product->get_id(),AWCDP_DEPOSITS_META_KEY,'yes');update_post_meta($product->get_id(),AWCDP_DEPOSITS_TYPE,'fixed');update_post_meta($product->get_id(),AWCDP_DEPOSITS_AMOUNT,'26');
update_option('awcdp_text_settings',array_merge((array)get_option('awcdp_text_settings',[]), [
    'pay_deposit_text'=>'Aanbetaling','pay_full_text'=>'Volledig betalen','deposit_text'=>'Je betaalt nu ',
    'to_pay_text'=>'Nu te betalen','future_payment_text'=>'Na levering','deposit_amount_text'=>'Aanbetaling'
]));
wp_set_current_user(1);flush_rewrite_rules();echo "Configured product ".$product->get_id()."\n";
