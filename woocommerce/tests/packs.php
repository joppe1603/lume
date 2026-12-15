<?php
/** CLI-only guest checkout and offline supplier payload checks. No order or email is created. */
if (!defined('WP_CLI') || !WP_CLI) exit;
if (mauyi_is_open() || wp_get_environment_type() === 'production' || get_option('mauyi_selfnamed_dispatch_enabled') === 'yes' || get_current_user_id()) {
    WP_CLI::error('Run on the test shop only, as an anonymous visitor.');
}
$block = static function () {
    throw new RuntimeException('Unexpected network request, order write or email.');
};
add_filter('pre_wp_mail', $block, -999);
// The request guard covers this CLI simulation. Suppress WordPress's unrelated
// shutdown loopback only in this process, without changing cron settings.
remove_action('shutdown', '_wp_cron');
add_filter('pre_http_request', $block, -999);
add_action('woocommerce_before_order_object_save', $block, -999);
add_action('woocommerce_before_order_item_object_save', $block, -999);
$check = static function ($condition, $why) {
    if (!$condition) throw new RuntimeException($why);
};
if (!WC()->cart) wc_load_cart();
$id = wc_get_product_id_by_sku('MAU-JELLY-30');
$cart = WC()->cart;
$cart->get_cart();
$check($id && $cart->is_empty(), 'Expected an empty guest cart');
WC()->customer->set_billing_country('NL');
WC()->customer->set_shipping_country('NL');
$sync = new Selfnamed\Model\Orders_Sync();
$api = new ReflectionProperty($sync, 'api');
$api->setValue($sync, new class {
    public function get_product_by_id(int $id) {
        return (object)['error'=>false,'data'=>(object)['weight'=>0,'volume'=>30]];
    }
});
$convert = new ReflectionMethod($sync, 'convert_to_selfnamed_format');
$cases = [
    ['single','deposit',1,52,26], ['duo','deposit',2,94,47], ['duo','full',2,94,0],
    ['single','full',1,52,0], ['duo','deposit',2,94,47], ['single','deposit',1,52,26],
];
foreach ($cases as [$pack,$plan,$qty,$total,$deposit]) {
    wc_clear_notices();
    $check(mauyi_set_jelly_pack($id, $pack, $plan), 'Add to cart');
    $line = mauyi_current_line();
    do_action('woocommerce_check_cart_items');
    $check(count($cart->get_cart()) === 1 && !wc_notice_count('error'), 'Cart validation');
    $check(mauyi_jelly_pack($line) === $pack && (int)$line['quantity'] === $qty, 'Pack and quantity');
    $check(round($line['line_total']+$line['line_tax'],2) === (float)$total, 'Item total');
    $check((float)$cart->get_total('edit') === (float)$total, 'Cart total');
    $check((float)($line['awcdp_deposit']['deposit'] ?? 0) === (float)$deposit, 'Payment split');
    $_POST['mauyi_plan'] = $plan;
    $_POST['mauyi_choice'] = $pack;
    mauyi_validate_pack();
    $check(!wc_notice_count('error'), 'Selected order must pass validation');
    $_POST['mauyi_plan'] = $plan === 'deposit' ? 'full' : 'deposit';
    mauyi_validate_pack();
    $check(wc_notice_count('error') === 1, 'Do not accept an outdated payment plan');
    wc_clear_notices();
    $_POST['mauyi_plan'] = $plan;
    $_POST['mauyi_choice'] = $pack === 'duo' ? 'single' : 'duo';
    mauyi_validate_pack();
    $check(wc_notice_count('error') === 1, 'Do not accept an outdated order summary');
    wc_clear_notices();
    $check((float)wc_get_product($id)->get_price() === 52.0, 'Catalog price remains intact');
    $check(!mauyi_set_jelly_pack($id,'unknown','full') && !mauyi_set_jelly_pack($id,'duo','unknown'), 'Invalid inputs');
    $check(mauyi_jelly_pack(mauyi_current_line()) === $pack, 'Invalid entry cannot change selection');
    $order = new WC_Order();
    $order->set_date_created(strtotime('2026-12-15 09:00:00 UTC'));
    $order->set_currency('EUR');
    $order->set_billing_email('test@example.invalid');
    $order->set_billing_country('NL');
    $order->set_shipping_country('NL');
    $order->set_billing_first_name('Test');
    $order->set_billing_last_name('Voorbeeld');
    $item = new WC_Order_Item_Product();
    $item->set_product(wc_get_product($id));
    $item->set_quantity($qty);
    $item->set_subtotal($line['line_subtotal']);
    $item->set_total($line['line_total']);
    $item->set_taxes($line['line_tax_data']);
    $order->add_item($item);
    $order->set_cart_tax($line['line_tax']);
    $order->set_total($total);
    $mapped = $convert->invoke($sync, $order);
    $check(count($mapped['orderItems'] ?? []) === 1, 'Expected one mapped order line');
    $check((int)$mapped['orderItems'][0]['quantity'] === $qty, 'Supplier quantity');
    $check((int)$mapped['orderItems'][0]['productId'] === (int)$item->get_product()->get_meta('_selfnamed_product_id'), 'Supplier product');
    $invoice = $mapped['invoice'];
    $check((float)$invoice['grandTotal'] === (float)$total, 'Supplier invoice total');
    $check((float)$invoice['items'][0]['itemPrice'] === (float)($total/$qty), 'Supplier unit price');
    $check((int)$invoice['items'][0]['quantity'] === $qty && $invoice['shippingAddress']['country'] === 'NL', 'Supplier destination');
    WP_CLI::log($pack.' '.$plan.' qty='.$qty.' total='.$total.' deposit='.$deposit.' supplier payload OK');
}
$cart->empty_cart();
WP_CLI::success('All pack checks passed. No supplier requests, orders or emails.');
