<?php
/** Build offline examples only in the closed WooCommerce shop through WP-CLI. */
if (!defined('WP_CLI') || !WP_CLI || !current_user_can('manage_woocommerce')) exit;
if (mauyi_is_open() || wp_get_environment_type()==='production' || get_option('mauyi_selfnamed_dispatch_enabled')==='yes') WP_CLI::error('Run on the test storefront only.');
$block = static function () {throw new RuntimeException('Unexpected transport or persistence during offline rendering');};
add_filter('pre_wp_mail',$block,-999);
add_filter('pre_http_request',$block,-999);
add_action('woocommerce_before_order_object_save',$block,-999);
add_action('woocommerce_before_order_item_object_save',$block,-999);
remove_action('shutdown', '_wp_cron');
$messages = [];
$examples = [
    'customer_processing_order'=>'processing',
    'customer_invoice'=>'pending',
    'customer_on_hold_order'=>'on-hold',
    'customer_failed_order'=>'failed',
    'customer_note'=>'processing',
    'customer_completed_order'=>'completed',
];

foreach (MAUYI_JELLY_PACKS as $pack=>$terms) foreach (MAUYI_ADDONS as $extras=>$_) {
    $order = new class extends WC_Order {
        public function get_order_number() {return 'VOORBEELD';}
    };
    $address=['first_name'=>'Robin','last_name'=>'Voorbeeld','address_1'=>'Teststraat 1','city'=>'Voorbeeldstad','postcode'=>'0000 AA','country'=>'NL'];
    $order->set_address($address, 'shipping');
    $order->set_address($address+['email'=>'robin@example.invalid'], 'billing');
    $order->set_order_key('wc_order_voorbeeld');
    $order->set_currency('EUR');
    $order->set_date_created(strtotime('2026-12-15 09:00:00 UTC'));
    $order->set_payment_method_title('iDEAL | Wero');
    $order->set_prices_include_tax(true);
    $total=mauyi_basket_total($pack,$extras);
    $vat=0;
    foreach (mauyi_basket($pack,$extras) as $sku=>$line) {
        $item=new WC_Order_Item_Product();
        $item->set_product(wc_get_product(wc_get_product_id_by_sku($sku)));
        $item->set_quantity($line['quantity']);
        $price=$line['unit']*$line['quantity'];
        $tax=round($price*21/121,2);
        $vat+=$tax;
        $item->set_subtotal($price-$tax);
        $item->set_total($price-$tax);
        $item->set_taxes(['total'=>[1=>$tax],'subtotal'=>[1=>$tax]]);
        $order->add_item($item);
    }
    $shipping=new WC_Order_Item_Shipping();
    $shipping->set_method_title('Bezorging inbegrepen');
    $shipping->set_method_id('free_shipping');
    $shipping->set_total('0');
    $order->add_item($shipping);
    $order->set_cart_tax($vat);
    $order->set_total($total);
    $remaining=number_format($total/2,2,',','.');
    $notes=[
        'shipping'=>'Je bestelling is verzonden. Je verzendgegevens: Voorbeeldvervoerder · TEST-123.',
        'balance'=>'Je bestelling is geleverd. Je openstaande restbetaling bedraagt €'.$remaining.'. Je kunt deze voldoen via https://mauyi.nl/kassa/afrekenen/order-pay/0?pay_for_order=true&key=voorbeeld',
        'message'=>'Je adres is aangepast.',
    ];
    $set=$pack.'-'.$extras;
    foreach (WC()->mailer()->get_emails() as $email) {
        if (!isset($examples[$email->id])) continue;
        $order->set_status($examples[$email->id]);
        $email->object=$order;
        $email->placeholders['{order_number}']=$order->get_order_number();
        $email->placeholders['{order_date}']=wc_format_datetime($order->get_date_created());
        foreach (($email->id==='customer_note' ? $notes : [$email->id=>null]) as $name=>$note) {
            if ($note!==null) $email->customer_note=$note;
            $subject=$email->get_subject();
            $html=apply_filters('woocommerce_mail_content',$email->style_inline($email->get_content_html()));
            $txt=apply_filters('woocommerce_mail_content',$email->get_content_plain());
            if (!str_contains($subject,'VOORBEELD') || str_contains($html,'sslip.io') || $order->get_id() || $item->get_id()) throw new RuntimeException('Unexpected preview');
            // No executable order key can leave the preview generator.
            $html=preg_replace('~https?://[^"\\\\<>\s]+/order-pay[^"\\\\<>\s]*~u','https://mauyi.nl/#voorbeeld-betaling',$html);
            $txt=preg_replace('~https?://\S+/order-pay\S*~u','https://mauyi.nl/#voorbeeld-betaling',$txt);
            $messages[$set][$name]=compact('subject','html','txt');
        }
    }
    if (count($messages[$set])!==8) throw new RuntimeException('Missing message');
}
echo 'OFFLINE-PREVIEW:'.base64_encode(gzencode(wp_json_encode($messages))).PHP_EOL;
