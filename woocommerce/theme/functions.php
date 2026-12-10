<?php
add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
});
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('mauyi-store', get_stylesheet_uri(), [], '1.0.3');
});
add_filter('woocommerce_return_to_shop_text', function () { return 'Bekijk het Jelly Serum'; });
add_filter('woocommerce_add_to_cart_redirect', function () { return wc_get_checkout_url(); });
add_filter('woocommerce_product_single_add_to_cart_text', function () { return 'Verder naar afrekenen'; });
add_filter('woocommerce_order_button_text', function () { return 'Bestellen en betalen'; });
remove_action('woocommerce_sidebar', 'woocommerce_get_sidebar', 10);
