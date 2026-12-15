<?php
/** Plugin Name: MAUYI serum en routine */
defined('ABSPATH') || exit;

const MAUYI_JELLY_SKU = 'MAU-JELLY-30';
const MAUYI_JELLY_PACKS = [
    'single'=>['quantity'=>1, 'unit'=>52],
    'duo'=>['quantity'=>2, 'unit'=>47],
    'trio'=>['quantity'=>3, 'unit'=>44],
];
const MAUYI_PRODUCTS = [
    MAUYI_JELLY_SKU=>['supplier'=>310278, 'base'=>52, 'volume'=>'30 ml', 'image'=>'flacon-en-doos'],
    'MAU-MILK-190'=>['supplier'=>314057, 'base'=>26, 'volume'=>'190 ml', 'image'=>'reinigingsmelk'],
    'MAU-DAY-50'=>['supplier'=>314056, 'base'=>36, 'volume'=>'50 ml', 'image'=>'dagcreme-pomp'],
];
// Exactly one of each selected companion, even when buying two or three serums.
const MAUYI_ADDONS = [
    'none'=>[],
    'milk'=>['MAU-MILK-190'=>26],
    'cream'=>['MAU-DAY-50'=>36],
    'both'=>['MAU-MILK-190'=>24, 'MAU-DAY-50'=>34],
];
function mauyi_basket($pack, $extras) {
    if (!is_string($pack) || !is_string($extras) || !isset(MAUYI_JELLY_PACKS[$pack], MAUYI_ADDONS[$extras])) return [];
    $lines = [MAUYI_JELLY_SKU=>MAUYI_JELLY_PACKS[$pack]];
    foreach (MAUYI_ADDONS[$extras] as $sku=>$price) $lines[$sku] = ['quantity'=>1, 'unit'=>$price];
    return $lines;
}
function mauyi_basket_total($pack, $extras) {
    $total = 0;
    foreach (mauyi_basket($pack, $extras) as $line) $total += $line['quantity'] * $line['unit'];
    return $total;
}
function mauyi_supplier_product($product) {
    if (!$product || !isset(MAUYI_PRODUCTS[$product->get_sku()])) return false;
    return (string)$product->get_meta('_selfnamed_product_id') === (string)MAUYI_PRODUCTS[$product->get_sku()]['supplier'];
}
function mauyi_jelly_line($item) {
    return isset($item['data']) && $item['data']->get_sku() === MAUYI_JELLY_SKU;
}
function mauyi_jelly_pack($item) {
    if (!mauyi_jelly_line($item)) return '';
    $pack = $item['mauyi_pack'] ?? 'single'; // Carts started before pack selection.
    return is_string($pack) && isset(MAUYI_JELLY_PACKS[$pack])
        && (float)$item['quantity'] === (float)MAUYI_JELLY_PACKS[$pack]['quantity'] ? $pack : '';
}
function mauyi_current_line() {
    if (!function_exists('WC') || !WC()->cart) return null;
    $main = null;
    foreach (WC()->cart->get_cart_contents() as $item) {
        if (!mauyi_jelly_line($item)) continue;
        if ($main) return null;
        $main = $item;
    }
    return $main;
}
function mauyi_cart_spec($line) {
    return mauyi_basket(mauyi_jelly_pack($line), $line['mauyi_extras'] ?? 'none');
}
function mauyi_cart_matches($check_totals = false) {
    $main = mauyi_current_line();
    if (!$main || !($spec = mauyi_cart_spec($main))) return false;
    if (!empty($main['awcdp_deposit']['enable'])) return false;
    foreach (WC()->cart->get_cart_contents() as $line) {
        if (!mauyi_supplier_product($line['data'] ?? null)) return false;
        $sku = $line['data']->get_sku();
        $want = $spec[$sku] ?? null;
        if (!$want || ($line['mauyi_pack'] ?? 'single') !== mauyi_jelly_pack($main)
            || ($line['mauyi_extras'] ?? 'none') !== ($main['mauyi_extras'] ?? 'none')
            || (float)$line['quantity'] !== (float)$want['quantity']
            || (float)$line['data']->get_price() !== (float)$want['unit']
            || !empty($line['awcdp_deposit']['enable'])) return false;
        if ($check_totals) {
            $total = $want['quantity'] * $want['unit'];
            $gross = (float)($line['line_total'] ?? 0) + (float)($line['line_tax'] ?? 0);
            if (round($gross,2) !== (float)$total) return false;
        }
        unset($spec[$sku]);
    }
    if ($spec) return false;
    return !$check_totals || round((float)WC()->cart->get_total('edit'),2) ===
        (float)mauyi_basket_total(mauyi_jelly_pack($main), $main['mauyi_extras'] ?? 'none');
}

// Keep individual products limited to one. Only the chosen serum pack may contain more.
add_filter('woocommerce_add_to_cart_sold_individually_quantity', static function ($amount, $requested, $id, $variant, $data) {
    $pack = $data['mauyi_pack'] ?? '';
    if (!is_string($pack) || !isset(MAUYI_JELLY_PACKS[$pack])) return $amount;
    $qty = MAUYI_JELLY_PACKS[$pack]['quantity'];
    return (float)$requested === (float)$qty && (int)$id === (int)wc_get_product_id_by_sku(MAUYI_JELLY_SKU) ? $qty : $amount;
}, 10, 5);
add_filter('woocommerce_is_sold_individually', static function ($individual, $product) {
    if (!$individual || $product->get_sku() !== MAUYI_JELLY_SKU) return $individual;
    return !in_array(mauyi_jelly_pack(mauyi_current_line()), ['duo','trio'], true);
}, 10, 2);

function mauyi_price_jelly_line($item) {
    if (empty($item['data'])) return $item;
    $sku = $item['data']->get_sku();
    $spec = mauyi_basket($item['mauyi_pack'] ?? 'single', $item['mauyi_extras'] ?? 'none');
    if (!isset($spec[$sku]) || (float)$item['quantity'] !== (float)$spec[$sku]['quantity']) return $item;
    $unit = $spec[$sku]['unit'];
    // Cloning keeps every discount local to this cart.
    $item['data'] = clone $item['data'];
    $item['data']->set_price((string)$unit);
    return $item;
}
add_filter('woocommerce_add_cart_item', 'mauyi_price_jelly_line', 5);
add_filter('woocommerce_get_cart_item_from_session', 'mauyi_price_jelly_line', 15);
// All new MAUYI checkouts use a single order total. Never reinterpret an old
// deposit request as permission to charge the full amount.
// Companion products are hidden in Woo and selected only as part of a serum routine.
add_filter('woocommerce_is_purchasable', static function ($can_buy, $product) {
    $sku = $product->get_sku();
    if (!$can_buy || $sku === MAUYI_JELLY_SKU || !isset(MAUYI_PRODUCTS[$sku])) return $can_buy;
    // A public availability read needs Woo's other purchasability checks, but
    // must not open the cart validator or require a Woo cart/session.
    if (($GLOBALS['mauyi_preview_product'] ?? null) === $product) return $can_buy;
    // The session loader checks purchasability before it adds the first item.
    if (doing_action('wp_loaded') && !did_action('woocommerce_cart_loaded_from_session')) return $can_buy;
    $spec = $GLOBALS['mauyi_setting_pack'] ?? mauyi_cart_spec(mauyi_current_line());
    return isset($spec[$sku]);
}, 20, 2);
add_filter('woocommerce_add_to_cart_validation', static function ($ok, $id) {
    $product = wc_get_product($id);
    if (!$product || !isset(MAUYI_PRODUCTS[$product->get_sku()]) || $product->get_sku() === MAUYI_JELLY_SKU) return $ok;
    return $ok && isset($GLOBALS['mauyi_setting_pack'][$product->get_sku()]);
}, 20, 2);

// Woo's has_enough_stock() alone also permits backorders. On managed stock
// subtract pending reservations once per SKU. Supplier-managed products without
// a quantity rely on Woo's explicit in-stock status, never an inferred quantity.
function mauyi_quantity_available($product, $sku, $quantity, &$held) {
    if (!$product || !is_string($sku) || !isset(MAUYI_PRODUCTS[$sku]) || $product->get_sku() !== $sku
        || !is_int($quantity) || $quantity < 1 || !mauyi_supplier_product($product)
        || $product->get_status() !== 'publish' || $product->get_stock_status() !== 'instock'
        || (float)$product->get_regular_price() !== (float)MAUYI_PRODUCTS[$sku]['base']
        || !$product->is_purchasable() || !$product->is_in_stock()
        || !$product->has_enough_stock($quantity) || $product->is_on_backorder($quantity)) return false;
    if (!$product->managing_stock()) return true;
    $stock = $product->get_stock_quantity();
    $held ??= wc_get_held_stock_quantity($product);
    return is_numeric($stock) && is_numeric($held) && is_finite((float)$stock) && is_finite((float)$held)
        && (float)$held >= 0 && (float)$stock >= (float)$held + $quantity;
}

// Only the classic checkout writes cart lines. Build a per-request public
// snapshot with at most one lookup for each catalogue SKU and no held counts,
// order IDs, customer data or error details in the response.
function mauyi_offer_stock() {
    if (isset($GLOBALS['mauyi_setting_pack']) || isset($GLOBALS['mauyi_preview_product'])) return [];
    $quantities = [];
    foreach (MAUYI_PRODUCTS as $sku=>$_) {
        $values = $sku === MAUYI_JELLY_SKU ? array_column(MAUYI_JELLY_PACKS,'quantity') : [1];
        try {
            $id = wc_get_product_id_by_sku($sku);
            if (!$id || !($product = wc_get_product($id))) continue;
            $GLOBALS['mauyi_preview_product'] = $product;
            $held = null;
            foreach ($values as $qty) $quantities[$sku][$qty] = mauyi_quantity_available($product,$sku,$qty,$held);
        } catch (Throwable $unavailable) {
            $quantities[$sku] = [];
        } finally {
            unset($GLOBALS['mauyi_preview_product']);
        }
    }
    return $quantities;
}

// Read the current catalogue again just before changing the cart and just
// before checkout. A public snapshot is never authority to accept an order.
function mauyi_orderable_lines($id, $spec) {
    $items = [];
    try {
        foreach ($spec as $sku=>$want) {
            $pid = $sku === MAUYI_JELLY_SKU ? (int)$id : wc_get_product_id_by_sku($sku);
            $product = $pid ? wc_get_product($pid) : null;
            $held = null;
            if (!mauyi_quantity_available($product,$sku,$want['quantity'],$held)) return [];
            $items[$pid] = $want['quantity'];
        }
    } catch (Throwable $unavailable) {
        return [];
    }
    return $items;
}

function mauyi_set_jelly_pack($id, $pack, $plan, $extras = 'none') {
    $spec = mauyi_basket($pack, $extras);
    if (!$spec || $plan !== 'full' || isset($GLOBALS['mauyi_setting_pack'])) return false;
    $cart = WC()->cart;
    $old = $cart->get_cart();
    $previous = $cart->get_removed_cart_contents();
    foreach ($old as $item) {
        if (empty($item['data']) || !isset(MAUYI_PRODUCTS[$item['data']->get_sku()])) return false;
    }
    $GLOBALS['mauyi_setting_pack'] = $spec;
    $changed = $success = false;
    try {
        $items = mauyi_orderable_lines($id,$spec);
        if (!$items) return false;
        $changed = true;
        foreach ($old as $key=>$item) $cart->remove_cart_item($key);
        $_POST['awcdp_deposit_option'] = $_REQUEST['awcdp_deposit_option'] = 'no';
        if (is_array($_REQUEST['data'] ?? null)) unset($_REQUEST['data']['awcdp_deposit_option']);
        foreach ($items as $pid=>$qty) {
            if (!$cart->add_to_cart($pid, $qty, 0, [], ['mauyi_pack'=>$pack,'mauyi_extras'=>$extras])) return false;
        }
        $cart->calculate_totals();
        $main = mauyi_current_line();
        $success = mauyi_cart_matches() && empty($main['awcdp_deposit']['enable']);
        return $success;
    } finally {
        unset($GLOBALS['mauyi_setting_pack']);
        if ($changed) {
            $cart->set_removed_cart_contents($previous);
            if (!$success) {
                $cart->set_cart_contents($old);
                $cart->calculate_totals();
            }
        }
    }
}

add_filter('woocommerce_update_cart_validation', static function ($valid, $key, $item, $quantity) {
    if (!isset(MAUYI_PRODUCTS[$item['data']->get_sku()]) || (float)$quantity === (float)$item['quantity']) return $valid;
    wc_add_notice('Pas de samenstelling van je set aan bij je bestelling.', 'error');
    return false;
}, 10, 4);
// Direct removal also drops the bundle discount. Do not leave an orphaned companion.
add_action('woocommerce_cart_item_removed', static function ($key,$cart) {
    if (isset($GLOBALS['mauyi_setting_pack'])) return;
    $removed = $cart->get_removed_cart_contents()[$key] ?? [];
    if (!isset($removed['mauyi_pack'])) return;
    $line = mauyi_current_line();
    if (!$line) {
        if (!$cart->is_empty()) $cart->empty_cart();
        return;
    }
    $extras = 'none';
    foreach ($cart->get_cart_contents() as $row) {
        if ($row['data']->get_sku() === 'MAU-MILK-190') $extras = 'milk';
        if ($row['data']->get_sku() === 'MAU-DAY-50') $extras = 'cream';
    }
    mauyi_set_jelly_pack($line['product_id'], mauyi_jelly_pack($line), 'full', $extras);
    $cart->set_removed_cart_contents([]);
}, 10, 2);
add_action('woocommerce_check_cart_items', static function () {
    if (!WC()->cart->is_empty() && !mauyi_cart_matches()) {
        wc_add_notice('Je set is gewijzigd. Kies je producten opnieuw op de serumpagina.', 'error');
    }
}, 5);

function mauyi_post_extras($input) {
    // At checkout use two independent checkboxes. An unchecked pair means no extras.
    if (!isset($input['mauyi_edit_extras'])) return 'none';
    $milk = ($input['mauyi_milk'] ?? '') === 'yes';
    $cream = ($input['mauyi_cream'] ?? '') === 'yes';
    return $milk && $cream ? 'both' : ($milk ? 'milk' : ($cream ? 'cream' : 'none'));
}
// Native Woo review AJAX keeps billing details and the selected payment method intact.
add_action('woocommerce_checkout_update_order_review', static function ($serialized) {
    parse_str($serialized, $input);
    $pack = $input['mauyi_choice'] ?? '';
    $item = mauyi_current_line();
    if (!$item || !is_string($pack) || !isset(MAUYI_JELLY_PACKS[$pack])) return;
    if (!empty($item['awcdp_deposit']['enable'])) return;
    $plan = $input['mauyi_plan'] ?? 'full';
    $extras = isset($input['mauyi_edit_extras']) ? mauyi_post_extras($input) : ($item['mauyi_extras'] ?? 'none');
    if ($plan !== 'full' || ($pack === mauyi_jelly_pack($item) && $extras === ($item['mauyi_extras'] ?? 'none'))) return;
    if (!mauyi_set_jelly_pack($item['product_id'], $pack, $plan, $extras)) {
        wc_add_notice('We konden je bestelling niet aanpassen. Controleer je keuze en probeer het opnieuw.', 'error');
    }
});

add_action('woocommerce_checkout_process', 'mauyi_validate_pack');
function mauyi_validate_pack() {
    $line = mauyi_current_line();
    $plan = $_POST['mauyi_plan'] ?? 'full';
    if (!$line || !mauyi_cart_matches(true) || mauyi_jelly_pack($line) !== ($_POST['mauyi_choice'] ?? 'single')
        || ($line['mauyi_extras'] ?? 'none') !== mauyi_post_extras($_POST) || $plan !== 'full'
        || (isset($_POST['awcdp_deposit_option']) && $_POST['awcdp_deposit_option'] !== 'no')) {
        wc_add_notice('Controleer je producten en het bijgewerkte totaal voordat je verdergaat.', 'error');
    } elseif (!mauyi_orderable_lines($line['product_id'] ?? 0,mauyi_cart_spec($line))) {
        wc_add_notice('Deze combinatie is niet meer beschikbaar. Kies je producten opnieuw.', 'error');
    }
}
add_action('woocommerce_checkout_create_order', static function ($order) {
    $line = mauyi_current_line();
    if ($line && ($pack = mauyi_jelly_pack($line))) {
        $extras = $line['mauyi_extras'] ?? 'none';
        $order->update_meta_data('_mauyi_pack', $pack);
        $order->update_meta_data('_mauyi_extras', $extras);
        $order->update_meta_data('_mauyi_first_pack', WC()->session->get('mauyi_first_pack', $pack));
        $order->update_meta_data('_mauyi_first_extras', WC()->session->get('mauyi_first_extras', $extras));
    }
}, 5);

// The supplier builds its invoice by looking up the product again. Only apply a
// known unit price on a matching paid line, never by editing a catalog product.
add_filter('woocommerce_order_item_product', static function ($product, $item) {
    if (!$product || !isset(MAUYI_PRODUCTS[$product->get_sku()])) return $product;
    $sku = $product->get_sku();
    $qty = (int)$item->get_quantity();
    $gross = round((float)$item->get_total() + (float)$item->get_total_tax(), 2);
    $allowed = $sku === MAUYI_JELLY_SKU ? MAUYI_JELLY_PACKS : [['quantity'=>1,'unit'=>MAUYI_ADDONS['both'][$sku]]];
    foreach ($allowed as $spec) {
        if ($qty !== $spec['quantity'] || $gross !== (float)($qty * $spec['unit'])) continue;
        $copy = clone $product;
        $copy->set_price((string)$spec['unit']);
        return $copy;
    }
    return $product;
}, 10, 2);
