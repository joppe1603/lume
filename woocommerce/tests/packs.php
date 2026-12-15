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
$cases = [];
foreach (['single'=>[1,52],'duo'=>[2,94],'trio'=>[3,132]] as $pack=>[$qty,$serum]) {
    foreach (['none'=>0, 'milk'=>26, 'both'=>58, 'cream'=>36] as $extras=>$up) {
        foreach (['deposit','full'] as $plan) $cases[] = [$pack,$plan,$qty,$serum+$up,$extras];
    }
}
foreach ($cases as [$pack,$plan,$qty,$total,$extras]) {
    wc_clear_notices();
    $deposit = $plan === 'deposit' ? $total/2 : 0;
    $name = $pack.' '.$extras.' '.$plan;
    $check(mauyi_set_jelly_pack($id, $pack, $plan, $extras), $name.' add to cart');
    $line = mauyi_current_line();
    do_action('woocommerce_check_cart_items');
    $num = $extras === 'none' ? 1 : ($extras === 'both' ? 3 : 2);
    $check(count($cart->get_cart()) === $num && !wc_notice_count('error'), $name.' cart validation');
    $check(mauyi_jelly_pack($line) === $pack && (int)$line['quantity'] === $qty, 'Pack and quantity');
    $check(round((float)$cart->get_total('edit'),2) === (float)$total, $name.' cart total '.(float)$cart->get_total('edit'));
    $sum = 0;
    foreach ($cart->get_cart() as $row) $sum += (float)($row['awcdp_deposit']['deposit'] ?? 0);
    $check(round($sum,2) === (float)$deposit, $name.' payment split '.$sum);
    $_POST['mauyi_plan'] = $plan;
    $_POST['mauyi_choice'] = $pack;
    $_POST['mauyi_edit_extras'] = '1';
    $_POST['mauyi_milk'] = in_array($extras,['milk','both'],true) ? 'yes' : '';
    $_POST['mauyi_cream'] = in_array($extras,['cream','both'],true) ? 'yes' : '';
    mauyi_validate_pack();
    $check(!wc_notice_count('error'), $name.' must pass validation');
    $_POST['mauyi_cream'] = $_POST['mauyi_cream'] ? '' : 'yes';
    mauyi_validate_pack();
    $check(wc_notice_count('error') === 1, 'Do not accept an outdated cream choice');
    wc_clear_notices();
    $_POST['mauyi_cream'] = $_POST['mauyi_cream'] ? '' : 'yes';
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
    $check(!mauyi_set_jelly_pack($id,'unknown','full') && !mauyi_set_jelly_pack($id,'duo','unknown')
        && !mauyi_set_jelly_pack($id,'duo','full', 'unknown') && !mauyi_set_jelly_pack(29,'duo','deposit','both'), 'Invalid inputs');
    $check(mauyi_jelly_pack(mauyi_current_line()) === $pack && mauyi_cart_matches(true), 'Invalid entry cannot change selection');
    $order = new WC_Order();
    $order->set_date_created(strtotime('2026-12-15 09:00:00 UTC'));
    $order->set_currency('EUR');
    $order->set_billing_email('test@example.invalid');
    $order->set_billing_country('NL');
    $order->set_shipping_country('NL');
    $order->set_billing_first_name('Test');
    $order->set_billing_last_name('Voorbeeld');
    $order->update_meta_data('_mauyi_pack',$pack);
    $order->update_meta_data('_mauyi_extras',$extras);
    $units = [];
    $tax = 0;
    foreach ($cart->get_cart() as $row) {
        $item = new WC_Order_Item_Product();
        $product = wc_get_product($row['product_id']);
        $item->set_product($product);
        $item->set_quantity($row['quantity']);
        $item->set_subtotal($row['line_subtotal']);
        $item->set_total($row['line_total']);
        $item->set_taxes($row['line_tax_data']);
        $order->add_item($item);
        $tax += $row['line_tax'];
        $units[(int)$product->get_meta('_selfnamed_product_id')] = [$row['quantity'],round(($row['line_total']+$row['line_tax'])/$row['quantity'],2)];
    }
    $order->set_cart_tax($tax);
    $order->set_total($total);
    $check(mauyi_order_matches($order), $name.' fulfilment');
    $mapped = $convert->invoke($sync, $order);
    $check(count($mapped['orderItems'] ?? []) === $num, 'Supplier lines');
    $invoice = $mapped['invoice'];
    $check((float)$invoice['grandTotal'] === (float)$total && $invoice['shippingAddress']['country'] === 'NL', 'Supplier invoice total and destination');
    $check(count($invoice['items']) === $num, 'Supplier invoice product count');
    foreach ($mapped['orderItems'] as $i=>$payload) {
        $pid = (int)$payload['productId'];
        $check(isset($units[$pid]) && (int)$payload['quantity'] === (int)$units[$pid][0], 'Supplier quantity');
        $check((float)$invoice['items'][$i]['itemPrice'] === (float)$units[$pid][1], $name.' supplier unit price');
        $check((int)$invoice['items'][$i]['quantity'] === (int)$units[$pid][0], 'Supplier qty');
        unset($units[$pid]);
    }
    $check(!$units, 'All mappings present');
    $order->update_meta_data('_mauyi_extras', $extras === 'both' ? 'milk' : 'both');
    $check(!mauyi_order_matches($order), 'No fulfilment with incorrect extras');
    WP_CLI::log($name.' qty='.$qty.' total='.$total.' deposit='.$deposit.' supplier payload OK');
}
$check(mauyi_set_jelly_pack($id,'single','deposit','both'), 'Start removal test');
foreach ($cart->get_cart() as $key=>$row) if ($row['data']->get_sku() === 'MAU-MILK-190') $cart->remove_cart_item($key);
$cart->calculate_totals();
$check(mauyi_cart_matches(true) && (float)$cart->get_total('edit') === 88.0, 'Restore cream price on removal');
foreach ($cart->get_cart() as $key=>$row) if (mauyi_jelly_line($row)) $cart->remove_cart_item($key);
$check($cart->is_empty(), 'No extras without serum');
$cart->empty_cart();
WP_CLI::success('All pack checks passed. No supplier requests, orders or emails.');
