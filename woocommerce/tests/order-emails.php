<?php
/**
 * Run with wp eval-file on the Dutch MAUYI test shop. No delivery or order persistence.
 */
if (!defined('WP_CLI') || !WP_CLI) exit;
if (mauyi_is_open() || wp_get_environment_type() === 'production') {
    WP_CLI::error('Run on the test shop only.');
}
$block = static function () {
    throw new RuntimeException('Unexpected write or email delivery in preview.');
};
add_filter('pre_wp_mail', $block, -999);
add_action('woocommerce_before_order_object_save', $block, -999);
add_action('woocommerce_before_order_item_object_save', $block, -999);
$check = static function ($ok, $test) {
    if (!$ok) throw new RuntimeException($test);
};

$sets = 0;
foreach (array_keys(MAUYI_JELLY_PACKS) as $pack) foreach (array_keys(MAUYI_ADDONS) as $extras) {
    $total = mauyi_basket_total($pack,$extras);
    $remaining = number_format($total / 2, 2, ',', '.');
    $order = new class extends WC_Order {
        public function get_order_number() { return 'VOORBEELD'; }
    };
    $order->set_address(['first_name' => 'Robin', 'country' => 'NL', 'email' => 'robin@example.invalid'], 'billing');
    $order->set_date_created(strtotime('2026-12-15 09:00:00 UTC'));
    $order->set_order_key('wc_order_voorbeeld');
    $order->set_currency('EUR');
    $names = [];
    foreach (mauyi_basket($pack,$extras) as $sku=>$line) {
        $item = new WC_Order_Item_Product();
        $product = wc_get_product(wc_get_product_id_by_sku($sku));
        $names[] = $product->get_name();
        $item->set_product($product);
        $item->set_quantity($line['quantity']);
        $item->set_subtotal($line['unit']*$line['quantity']);
        $item->set_total($line['unit']*$line['quantity']);
        $order->add_item($item);
    }
    $order->set_total($total);
    $statuses = [
        'customer_processing_order' => 'processing',
        'customer_invoice' => 'pending',
        'customer_completed_order' => 'completed',
        'customer_failed_order' => 'failed',
        'customer_on_hold_order' => 'on-hold',
        'customer_note' => 'processing',
    ];
    $pay_url = 'https://mauyi.nl/kassa/afrekenen/order-pay/0?pay_for_order=true&key=voorbeeld';
    $examples = [
        'generic' => ['Je adres is aangepast.', 'Nieuws over je bestelling'],
        'shipping' => ['Je bestelling is verzonden. Je verzendgegevens: TEST', 'Je pakket is onderweg'],
        'balance' => ['Je bestelling is geleverd. Je openstaande restbetaling bedraagt €' . $remaining . '. Je kunt deze voldoen via ' . $pay_url, 'Je tweede betaling'],
    ];
    $count = 0;
    foreach (WC()->mailer()->get_emails() as $email) {
        if (!isset($statuses[$email->id])) continue;
        $order->set_status($statuses[$email->id]);
        $email->object = $order;
        $email->placeholders['{order_number}'] = $order->get_order_number();
        $notes = $email->id === 'customer_note' ? $examples : ['order' => [null, null]];
        foreach ($notes as $kind => [$note, $title]) {
            if ($note !== null) $email->customer_note = $note;
            $html = apply_filters('woocommerce_mail_content', $email->style_inline($email->get_content_html()));
            $plain = apply_filters('woocommerce_mail_content',$email->get_content_plain());
            $check(!str_contains($plain,'<input') && !str_contains($plain,'mollie-woocommerce-orderKey'),'Checkout fields in text');
            $check(str_contains($html,'/mail/jelly-01/bon-serum.jpg') && str_contains($html,'BESTELLING'),'Order design and product thumbnail');
            if ($email->id === 'customer_completed_order') {
                $check(str_contains($html,'Zo gebruik je het serum') && str_contains($plain,'Zo gebruik je het serum'),'Care instructions');
                $check(str_contains($plain,'Masseer de reinigingsmelk')===in_array($extras,['milk','both'],true),'Milk care');
                $check(str_contains($plain,'Breng daarna de dagcrème')===in_array($extras,['cream','both'],true),'Cream care');
            }
            $check(str_contains($html, '15 december 2026') && str_contains($html, $total . ',00'), 'Date or total');
            foreach ($names as $product_name) {
                $check(str_contains(html_entity_decode($html), $product_name) && str_contains(html_entity_decode($plain), $product_name), 'Expected product in both templates for '.$email->id.' '.$product_name);
            }
            $check(str_contains($html, 'https://mauyi.nl/logo.png') && str_contains($html, 'mailto:hallo@mauyi.nl'), 'Brand and contact');
            $check(!str_contains($html, 'sslip.io') && !str_contains($html, '<input'), 'Private host or checkout field');
            $check(str_contains($email->get_subject(), 'VOORBEELD'), 'Order number in subject');
            if ($title) $check($email->get_heading() === $title, 'Heading for ' . $kind);
            if ($kind === 'balance') {
                $check(str_contains($html, 'Betaal €' . $remaining), 'Dynamic balance');
                $check(str_contains(html_entity_decode($html), 'href="' . $pay_url . '"'), 'Original payment URL');
                $check(str_contains(html_entity_decode($plain), $pay_url), 'Plain text payment URL');
            }
            if ($email->id === 'customer_invoice') {
                $check(str_contains($html, 'https://mauyi.nl/kassa/afrekenen/order-pay'), 'Native invoice URL');
                $check(str_contains($plain,'pay_for_order=true&key=wc_order_voorbeeld') && !str_contains($plain,'&#38;key='),'Plain-text invoice URL');
            }
            $count++;
        }
    }
    $check($count === 8, 'Missing template');
    foreach (['gettext_woocommerce' => 'mauyi_order_mail_copy', 'woocommerce_date_format' => 'mauyi_order_mail_date', 'woocommerce_order_item_thumbnail'=>'mauyi_order_mail_image', 'woocommerce_email_footer_text' => 'mauyi_order_mail_footer'] as $hook => $filter) {
        $check(has_filter($hook, $filter) === false, 'Filter left active after message');
    }
    $sets++;
    WP_CLI::log($pack.' '.$extras.' '.$total.' EUR · 8 previews in HTML and text OK');
    $check(!$order->get_id() && !$item->get_id(), 'Unexpected persistent IDs');
}
$check($sets === 12,'Missing combinations');
WP_CLI::success('All 96 templates passed in HTML and plain text. No emails sent or orders saved.');
