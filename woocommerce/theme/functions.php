<?php
defined('ABSPATH') || exit;

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
});

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('mauyi-store', get_stylesheet_uri(), [], '2.0.1');
}, 50);

add_filter('woocommerce_return_to_shop_text', function () { return 'Bekijk het Jelly Serum'; });
add_filter('woocommerce_add_to_cart_redirect', function () { return wc_get_checkout_url(); });
add_filter('woocommerce_product_single_add_to_cart_text', function () { return 'Verder naar afrekenen'; });
add_filter('woocommerce_order_button_text', function () {
    return function_exists('mauyi_is_open') && !mauyi_is_open() ? 'Testbestelling plaatsen' : 'Bestellen en betalen';
});
remove_action('woocommerce_sidebar', 'woocommerce_get_sidebar', 10);

add_filter('gettext_woocommerce', function ($translation, $text) {
    if (is_admin()) return $translation;
    $messages = [
        'Cart totals' => 'Je totaal',
        'Billing &amp; Shipping' => 'Factuur- en bezorgadres',
        'Billing & Shipping' => 'Factuur- en bezorgadres',
        'Proceed to checkout' => 'Verder naar afrekenen',
        'Update cart' => 'Winkelmand bijwerken',
        'Your cart is currently empty.' => 'Je winkelmand is nog leeg.',
        'Apartment, suite, unit, etc. (optional)' => 'Toevoeging (optioneel)',
    ];
    return $messages[$text] ?? $translation;
}, 10, 2);

add_filter('woocommerce_get_privacy_policy_text', function ($text, $type) {
    if ($type !== 'checkout') return $text;
    return 'We gebruiken je gegevens om je bestelling te verwerken. Lees ons <a href="https://mauyi.nl/privacy" target="_blank" rel="noopener">privacybeleid</a> en de <a href="https://mauyi.nl/voorwaarden" target="_blank" rel="noopener">verkoopvoorwaarden</a>.';
}, 10, 2);

// Keep the order summary together when WooCommerce refreshes the payment fragments.
add_action('woocommerce_checkout_before_order_review_heading', function () {
    echo '<section class="mauyi-summary" aria-labelledby="order_review_heading">';
});
add_action('woocommerce_checkout_after_order_review', function () {
    echo '</section>';
});
add_action('woocommerce_review_order_before_payment', function () {
    if (wp_doing_ajax()) return;
    $anchor = function_exists('mauyi_is_open') && !mauyi_is_open() ? '#proefbestelling' : '#verkrijgbaar';
    echo '<a class="mauyi-choice" href="' . esc_url('https://mauyi.nl/products/jelly-serum' . $anchor) . '">Betaalkeuze aanpassen</a>';
});

add_filter('woocommerce_cart_item_name', function ($name, $item) {
    if (!is_checkout() || empty($item['data']) || $item['data']->get_sku() !== 'MAU-JELLY-30') return $name;
    return '<img src="https://mauyi.nl/jelly/flacon-en-doos.webp" class="mauyi-thumb" alt="" width="68" height="80">' . $name . ' <span class="mauyi-volume">30 ml</span>';
}, 20, 2);

// WooCommerce uses a hidden field when a product is sold individually.
add_filter('woocommerce_cart_item_quantity', function ($html, $key, $item) {
    if (empty($item['data']) || !$item['data']->is_sold_individually()) return $html;
    return $html . '<span class="mauyi-quantity">' . esc_html((string) $item['quantity']) . '</span>';
}, 10, 3);

add_filter('woocommerce_default_address_fields', function ($fields) {
    if (isset($fields['address_2'])) {
        $fields['address_2']['label'] = 'Toevoeging';
        $fields['address_2']['placeholder'] = 'Toevoeging (optioneel)';
    }
    return $fields;
});

add_filter('woocommerce_cart_item_thumbnail', function ($html, $item) {
    if (empty($item['data']) || $item['data']->get_sku() !== 'MAU-JELLY-30') return $html;
    return '<img src="https://mauyi.nl/jelly/flacon-en-doos.webp" width="100" height="100" alt="Jelly Serum van 30 ml met doosje">';
}, 10, 2);
