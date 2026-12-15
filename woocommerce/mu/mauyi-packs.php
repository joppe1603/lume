<?php
/** Plugin Name: MAUYI Jelly Serum per flacon en per duo */
defined('ABSPATH') || exit;

const MAUYI_JELLY_SKU = 'MAU-JELLY-30';
const MAUYI_JELLY_PACKS = [
    'single'=>['quantity'=>1, 'unit'=>52],
    'duo'=>['quantity'=>2, 'unit'=>47],
];

function mauyi_jelly_line($item) {
    return isset($item['data']) && $item['data']->get_sku() === MAUYI_JELLY_SKU;
}

function mauyi_jelly_pack($item) {
    if (!mauyi_jelly_line($item)) return '';
    $pack = $item['mauyi_pack'] ?? 'single'; // Existing carts have no explicit selection.
    return is_string($pack) && isset(MAUYI_JELLY_PACKS[$pack])
        && (float)$item['quantity'] === (float)MAUYI_JELLY_PACKS[$pack]['quantity'] ? $pack : '';
}

function mauyi_current_line() {
    if (!function_exists('WC') || !WC()->cart) return null;
    $lines = WC()->cart->get_cart_contents();
    if (count($lines) !== 1) return null;
    $item = reset($lines);
    return mauyi_jelly_line($item) ? $item : null;
}

// Keep the catalog item sold individually. Only the marked line in this cart
// may carry two bottles. Core also re-fetches the product during validation.
add_filter('woocommerce_add_to_cart_sold_individually_quantity', static function ($amount, $requested, $id, $variant, $data) {
    if (($data['mauyi_pack'] ?? '') !== 'duo' || (float)$requested !== 2.0) return $amount;
    return (int)$id === (int)wc_get_product_id_by_sku(MAUYI_JELLY_SKU) ? 2 : $amount;
}, 10, 5);
add_filter('woocommerce_is_sold_individually', static function ($individual, $product) {
    if (!$individual || $product->get_sku() !== MAUYI_JELLY_SKU) return $individual;
    $line = mauyi_current_line();
    return !$line || mauyi_jelly_pack($line) !== 'duo';
}, 10, 2);

function mauyi_price_jelly_line($item) {
    if (!mauyi_jelly_line($item)) return $item;
    $pack = mauyi_jelly_pack($item) ?: 'single';
    $unit = MAUYI_JELLY_PACKS[$pack]['unit'];
    // Keep unit prices local to the cart. Never save a discounted catalog price.
    $item['data'] = clone $item['data'];
    $item['data']->set_price((string)$unit);
    if (!empty($item['awcdp_deposit']['enable'])) $item['awcdp_deposit']['original_price'] = $unit;
    return $item;
}
add_filter('woocommerce_add_cart_item', 'mauyi_price_jelly_line', 5);
add_filter('woocommerce_get_cart_item_from_session', 'mauyi_price_jelly_line', 15);

// The deposit extension uses a fixed amount per unit, including tax. The
// configured €26 stays in force for a single. Two times €23.50 equals €47.
add_filter('awcdp_product_deposit_amount', static function ($value, $id) {
    $line = mauyi_current_line();
    if (!$line || (int)$line['product_id'] !== (int)$id || mauyi_jelly_pack($line) !== 'duo') return $value;
    return MAUYI_JELLY_PACKS['duo']['unit'] / 2;
}, 20, 2);

function mauyi_set_jelly_pack($id, $pack, $plan) {
    if (!isset(MAUYI_JELLY_PACKS[$pack]) || !in_array($plan,['deposit','full'],true)) return false;
    $product = wc_get_product($id);
    $qty = MAUYI_JELLY_PACKS[$pack]['quantity'];
    if (!$product || $product->get_sku() !== MAUYI_JELLY_SKU || !$product->is_purchasable()
        || !$product->is_in_stock() || !$product->has_enough_stock($qty)) return false;
    $cart = WC()->cart;
    $old = $cart->get_cart();
    $previous = $cart->get_removed_cart_contents();
    foreach ($old as $key=>$item) {
        if ((int)$item['product_id'] === (int)$id) $cart->remove_cart_item($key);
    }
    $_POST['awcdp_deposit_option'] = $_REQUEST['awcdp_deposit_option'] = $plan === 'deposit' ? 'yes' : 'no';
    if (is_array($_REQUEST['data'] ?? null)) unset($_REQUEST['data']['awcdp_deposit_option']);
    $key = $cart->add_to_cart($id, $qty, 0, [], ['mauyi_pack'=>$pack]);
    // No "undo" path should reintroduce the old line alongside the replacement.
    $cart->set_removed_cart_contents($previous);
    if (!$key || mauyi_jelly_pack($cart->get_cart_item($key)) !== $pack) {
        $cart->set_cart_contents($old);
        $cart->calculate_totals();
        return false;
    }
    $cart->calculate_totals();
    return true;
}

add_filter('woocommerce_update_cart_validation', static function ($valid, $key, $item, $quantity) {
    if (!mauyi_jelly_line($item) || !$quantity || (float)$quantity === (float)$item['quantity']) return $valid;
    wc_add_notice('Kies één flacon of het duo om het aantal te wijzigen.', 'error');
    return false;
}, 10, 4);
add_action('woocommerce_check_cart_items', static function () {
    foreach (WC()->cart->get_cart() as $item) {
        if (!mauyi_jelly_line($item)) continue;
        $pack = mauyi_jelly_pack($item);
        if (!mauyi_current_line() || !$pack || (float)$item['data']->get_price() !== (float)MAUYI_JELLY_PACKS[$pack]['unit']) {
            wc_add_notice('Kies opnieuw één flacon of het duo op de productpagina.', 'error');
            break;
        }
    }
}, 5);

// Use WooCommerce's nonce-protected refresh so a change preserves the address,
// chosen payment method and split payment, including on a phone.
add_action('woocommerce_checkout_update_order_review', static function ($serialized) {
    parse_str($serialized, $input);
    $pack = $input['mauyi_choice'] ?? '';
    $item = mauyi_current_line();
    if (!$item || !is_string($pack) || !isset(MAUYI_JELLY_PACKS[$pack])) return;
    $current = !empty($item['awcdp_deposit']['enable']) ? 'deposit' : 'full';
    $plan = $input['mauyi_plan'] ?? $current;
    if (!in_array($plan,['deposit','full'],true) || ($pack === mauyi_jelly_pack($item) && $current === $plan)) return;
    if (!mauyi_set_jelly_pack($item['product_id'], $pack, $plan)) {
        wc_add_notice('We konden je bestelling niet aanpassen. Controleer je keuze en probeer het opnieuw.', 'error');
    }
});

add_action('woocommerce_checkout_process', 'mauyi_validate_pack');
function mauyi_validate_pack() {
    $line = mauyi_current_line();
    if (!$line) return;
    $pack = mauyi_jelly_pack($line);
    $chosen = $_POST['mauyi_choice'] ?? 'single';
    $total = $pack ? MAUYI_JELLY_PACKS[$pack]['quantity'] * MAUYI_JELLY_PACKS[$pack]['unit'] : 0;
    $split = !empty($line['awcdp_deposit']['enable']);
    $deposit = (float)($line['awcdp_deposit']['deposit'] ?? 0);
    $gross = (float)($line['line_total'] ?? 0) + (float)($line['line_tax'] ?? 0);
    $actual_plan = $split ? 'deposit' : 'full';
    if (!$pack || $pack !== $chosen || $actual_plan !== ($_POST['mauyi_plan'] ?? $actual_plan)
        || round($gross,2) !== (float)$total || ($split && round($deposit,2) !== (float)($total / 2))) {
        wc_add_notice('Controleer het aantal en het bijgewerkte totaal voordat je verdergaat.', 'error');
    }
}

add_action('woocommerce_checkout_create_order', static function ($order) {
    $line = mauyi_current_line();
    if ($line && ($pack = mauyi_jelly_pack($line))) {
        $order->update_meta_data('_mauyi_pack', $pack);
        $order->update_meta_data('_mauyi_first_pack', WC()->session->get('mauyi_first_pack', $pack));
    }
}, 5);

// Selfnamed reads get_product()->get_price() again for its invoice. On a
// verified duo use the actual unit price, without modifying the mapped SKU.
add_filter('woocommerce_order_item_product', static function ($product, $item) {
    if (!$product || $product->get_sku() !== MAUYI_JELLY_SKU || (int)$item->get_quantity() !== 2) return $product;
    $gross = (float)$item->get_total() + (float)$item->get_total_tax();
    if (round($gross,2) !== (float)(2 * MAUYI_JELLY_PACKS['duo']['unit'])) return $product;
    $copy = clone $product;
    $copy->set_price((string)MAUYI_JELLY_PACKS['duo']['unit']);
    return $copy;
}, 10, 2);
