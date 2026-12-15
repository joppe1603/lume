<?php
defined('ABSPATH') || exit;

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
});

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('mauyi-store', get_stylesheet_uri(), [], '2.2.0');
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
    if (wp_doing_ajax() || !($item = mauyi_current_line())) return;
    $split = !empty($item['awcdp_deposit']['enable']);
    $captions = mauyi_plan_captions($item);
    ?>
    <details class="mauyi-choice">
        <summary>Betaalkeuze aanpassen</summary>
        <fieldset class="mauyi-options">
            <legend>Wanneer wil je betalen?</legend>
            <label>
                <input type="radio" name="mauyi_plan" value="deposit" <?php checked($split); ?>>
                <span>In twee delen <?php echo $captions['small.mauyi-split']; ?></span>
            </label>
            <label>
                <input type="radio" name="mauyi_plan" value="full" <?php checked(!$split); ?>>
                <span>In één keer <?php echo $captions['small.mauyi-whole']; ?></span>
            </label>
        </fieldset>
    </details>
    <?php
});

add_filter('woocommerce_cart_item_name', function ($name, $item) {
    if (!is_checkout() || empty($item['data']) || $item['data']->get_sku() !== 'MAU-JELLY-30') return $name;
    $duo = mauyi_jelly_pack($item) === 'duo';
    $file = $duo ? 'duo' : 'flacon-en-doos';
    $caption = $duo ? '€47 per flacon' : '30 ml';
    return '<img src="https://mauyi.nl/jelly/' . $file . '.webp" class="mauyi-thumb" alt="" width="68" height="80">' . $name . ' <span class="mauyi-volume">' . $caption . '</span>';
}, 20, 2);

add_filter('woocommerce_checkout_cart_item_quantity', static function ($html, $item) {
    if (!mauyi_jelly_line($item)) return $html;
    return mauyi_jelly_pack($item) === 'duo' ? '<span class="product-quantity">2 × 30 ml</span>' : '<span class="product-quantity">1 flacon</span>';
}, 10, 2);

// WooCommerce uses a hidden field when a product is sold individually.
add_filter('woocommerce_cart_item_quantity', function ($html, $key, $item) {
    if (!mauyi_jelly_line($item)) return $html;
    return '<input type="hidden" name="cart[' . esc_attr($key) . '][qty]" value="' . (int)$item['quantity'] . '"><span class="mauyi-quantity">' . (int)$item['quantity'] . '</span>';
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
    if (mauyi_jelly_pack($item) === 'duo') return '<img src="https://mauyi.nl/jelly/duo.webp" width="100" height="100" alt="Twee flacons Jelly Serum">';
    return '<img src="https://mauyi.nl/jelly/flacon-en-doos.webp" width="100" height="100" alt="Jelly Serum van 30 ml met doosje">';
}, 10, 2);

function mauyi_plan_captions($item) {
    $pack = mauyi_jelly_pack($item);
    if (!$pack) return [];
    $total = MAUYI_JELLY_PACKS[$pack]['quantity'] * MAUYI_JELLY_PACKS[$pack]['unit'];
    $half = $total / 2;
    $plan = !empty($item['awcdp_deposit']['enable']) ? 'deposit' : 'full';
    return [
        'small.mauyi-split'=>'<small class="mauyi-split" data-pack="' . esc_attr($pack) . '" data-plan="' . $plan . '">€' . $half . ' nu en €' . $half . ' na levering</small>',
        'small.mauyi-whole'=>'<small class="mauyi-whole">€' . $total . ' bij je bestelling</small>',
    ];
}
add_filter('woocommerce_update_order_review_fragments', static function ($fragments) {
    $line = mauyi_current_line();
    return $line ? $fragments + mauyi_plan_captions($line) : $fragments;
});

add_action('woocommerce_checkout_before_order_review', static function () {
    $item = mauyi_current_line();
    if (!$item || !($pack = mauyi_jelly_pack($item))) return;
    ?>
    <fieldset class="mauyi-options" aria-describedby="mauyi-saving">
        <legend>Aantal flacons</legend>
        <label>
            <input type="radio" name="mauyi_choice" value="single" <?php checked($pack,'single'); ?>>
            <span>1 flacon <small>30 ml</small></span><b>€52</b>
        </label>
        <label>
            <input type="radio" name="mauyi_choice" value="duo" <?php checked($pack,'duo'); ?>>
            <span>2 flacons <small>2 × 30 ml · €47 per flacon</small></span><b>€94</b>
        </label>
        <p id="mauyi-saving">Twee flacons op één adres kosten samen €10 minder dan twee losse flacons.</p>
        <span class="mauyi-confirm" role="status"></span>
    </fieldset>
    <?php
});

add_action('wp_enqueue_scripts', static function () {
    if (!is_checkout() || is_wc_endpoint_url()) return;
    wp_add_inline_script('wc-checkout', <<<'JS'
jQuery(function ($) {
    var pending = false;
    $(document.body).on('change', '.mauyi-options input', function () {
        pending = true;
        $('.mauyi-confirm').text('Je totaal wordt bijgewerkt…');
        $('#place_order').prop('disabled', true);
        $(document.body).trigger('update_checkout');
    }).on('updated_checkout', function () {
        if (!pending) return;
        var pack = $('input[name="mauyi_choice"]:checked').val();
        var plan = $('input[name="mauyi_plan"]:checked').val();
        var summary = $('.mauyi-split');
        var ready = summary.attr('data-pack') === pack && summary.attr('data-plan') === plan;
        var payment = plan === 'deposit' ? summary.text() : $('.mauyi-whole').text();
        $('.mauyi-confirm').text(ready ? (pack === 'duo' ? 'Twee flacons. ' : 'Eén flacon. ') + payment : 'Controleer je keuze. Het totaal is nog niet bijgewerkt.');
        $('#place_order').prop('disabled', !ready);
        pending = !ready;
    });
});
JS
    );
}, 60);

add_action('woocommerce_before_cart', static function () {
    $item = mauyi_current_line();
    if (!$item || !($pack = mauyi_jelly_pack($item))) return;
    $duo = $pack === 'duo';
    $plan = !empty($item['awcdp_deposit']['enable']) ? 'deposit' : 'full';
    ?>
    <form method="post" class="mauyi-swap" action="https://mauyi.nl/kassa/start">
        <input type="hidden" name="plan" value="<?php echo esc_attr($plan); ?>">
        <input type="hidden" name="pack" value="<?php echo $duo ? 'single' : 'duo'; ?>">
        <input type="hidden" name="from_cart" value="yes">
        <div>
            <strong><?php echo $duo ? 'Je hebt het duo gekozen' : 'Een tweede flacon voor €42 extra'; ?></strong>
            <p><?php echo $duo ? 'Twee keer 30 ml op één adres, samen €94. Liever één flacon?' : 'Samen €94 op één adres. Je bespaart €10 vergeleken met twee losse flacons.'; ?></p>
        </div>
        <button type="submit"><?php echo $duo ? 'Kies 1 flacon · €52' : 'Kies het duo · €94'; ?></button>
    </form>
    <?php
});

add_action('woocommerce_thankyou', static function ($id) {
    $order = mauyi_fulfilment_order($id);
    if (!$order || !mauyi_fulfilment_paid($order)) return;
    ?>
    <aside class="mauyi-aftercare">
        <h2>De eerste keer met je serum</h2>
        <p>Breng na het reinigen een dun laagje aan. Gebruik daarna je eigen crème. Sluit overdag af met zonbescherming.</p>
        <a href="https://mauyi.nl/routine?via=herhaal">Bekijk de volgorde voor ochtend en avond</a>
    </aside>
    <?php
}, 30);
