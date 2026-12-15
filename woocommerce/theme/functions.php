<?php
defined('ABSPATH') || exit;

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
});

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('mauyi-store', get_stylesheet_uri(), [], '2.4.0');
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

function mauyi_thumbnail($item, $class = '') {
    $sku = isset($item['data']) ? $item['data']->get_sku() : '';
    if (!isset(MAUYI_PRODUCTS[$sku])) return '';
    $pack = mauyi_jelly_pack($item);
    $file = in_array($pack,['duo','trio'],true) ? $pack : MAUYI_PRODUCTS[$sku]['image'];
    return '<img src="https://mauyi.nl/jelly/'.esc_attr($file).'.webp" class="'.esc_attr($class).'" width="68" height="80" alt="">';
}
add_filter('woocommerce_cart_item_name', function ($name, $item) {
    if (!is_checkout() || !($thumb = mauyi_thumbnail($item, 'mauyi-thumb'))) return $name;
    $pack = mauyi_jelly_pack($item);
    $caption = $pack && $pack !== 'single' ? '€'.MAUYI_JELLY_PACKS[$pack]['unit'].' per flacon' : MAUYI_PRODUCTS[$item['data']->get_sku()]['volume'];
    return $thumb . $name . ' <span class="mauyi-volume">' . esc_html($caption) . '</span>';
}, 20, 2);
add_filter('woocommerce_checkout_cart_item_quantity', static function ($html, $item) {
    if (!mauyi_jelly_line($item)) return '';
    $quantity = (int)$item['quantity'];
    return '<span class="product-quantity">'.($quantity === 1 ? '1 flacon' : $quantity.' × 30 ml').'</span>';
}, 10, 2);

// WooCommerce uses a hidden field when a product is sold individually.
add_filter('woocommerce_cart_item_quantity', function ($html, $key, $item) {
    if (!isset(MAUYI_PRODUCTS[$item['data']->get_sku()])) return $html;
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
    return mauyi_thumbnail($item) ?: $html;
}, 10, 2);

function mauyi_plan_captions($item) {
    $pack = mauyi_jelly_pack($item);
    if (!$pack) return [];
    $extras = $item['mauyi_extras'] ?? 'none';
    $total = mauyi_basket_total($pack,$extras);
    $half = $total / 2;
    $plan = !empty($item['awcdp_deposit']['enable']) ? 'deposit' : 'full';
    $parts = [
        'small.mauyi-split'=>'<small class="mauyi-split" data-pack="' . esc_attr($pack) . '" data-extras="'.esc_attr($extras).'" data-plan="' . $plan . '">€' . $half . ' nu en €' . $half . ' na levering</small>',
        'small.mauyi-whole'=>'<small class="mauyi-whole">€' . $total . ' bij je bestelling</small>',
    ];
    $saving = MAUYI_JELLY_PACKS[$pack]['quantity'] * 52 + (isset(MAUYI_ADDONS[$extras]['MAU-MILK-190']) ? 26 : 0)
        + (isset(MAUYI_ADDONS[$extras]['MAU-DAY-50']) ? 36 : 0) - $total;
    $note = $saving ? '€'.$saving.' voordeel in je set. ' : '';
    $parts['p.mauyi-set-total'] = '<p class="mauyi-set-total">'.esc_html($note).'Totaal <strong>€'.$total.'</strong> inclusief bezorging.</p>';
    foreach (['milk'=>'MAU-MILK-190','cream'=>'MAU-DAY-50'] as $name=>$sku) {
        $included = isset(MAUYI_ADDONS[$extras][$sku]);
        $other = $name === 'milk' ? 'cream' : 'milk';
        $next = $included ? ($extras === 'both' ? $other : 'none') : ($extras === $other ? 'both' : $name);
        $after = mauyi_basket_total($pack,$next);
        $label = $included ? 'Zonder dit product €'.$after : 'Samen €'.$after;
        $amount = $included ? '€'.MAUYI_ADDONS[$extras][$sku] : '+ €'.($after-$total);
        $parts['span.mauyi-change-'.$name] = '<span class="mauyi-change-'.$name.'"><b>'.$amount.'</b><small>'.$label.'</small></span>';
    }
    return $parts;
}
add_filter('woocommerce_update_order_review_fragments', static function ($fragments) {
    $line = mauyi_current_line();
    return $line ? $fragments + mauyi_plan_captions($line) : $fragments;
});

add_action('woocommerce_checkout_before_order_review', static function () {
    $item = mauyi_current_line();
    if (!$item || !($pack = mauyi_jelly_pack($item))) return;
    $extras = $item['mauyi_extras'] ?? 'none';
    $captions = mauyi_plan_captions($item);
    ?>
    <fieldset class="mauyi-options" aria-describedby="mauyi-saving">
        <legend>Hoeveel Jelly Serum wil je?</legend>
        <?php foreach (MAUYI_JELLY_PACKS as $key=>$details) :
            $q = $details['quantity'];
            $price = $q * $details['unit']; ?>
            <label>
                <input type="radio" name="mauyi_choice" value="<?php echo esc_attr($key); ?>" <?php checked($pack,$key); ?>>
                <span><?php echo $q === 1 ? '1 flacon' : $q.' flacons'; ?> <small><?php echo $q === 1 ? '30 ml' : $q.' × 30 ml · €'.$details['unit'].' per flacon'; ?></small></span>
                <b>€<?php echo $price; ?></b>
            </label>
        <?php endforeach; ?>
        <p id="mauyi-saving">Met twee flacons bespaar je €10 en met drie €24. Alles gaat naar één adres.</p>
    </fieldset>
    <details class="mauyi-choice mauyi-addons" <?php echo $extras !== 'none' ? 'open' : ''; ?>>
        <summary>Reiniging en dagcrème kiezen</summary>
        <fieldset class="mauyi-options">
            <legend>Welke stap wil je toevoegen?</legend>
            <input type="hidden" name="mauyi_edit_extras" value="1">
            <?php foreach (['milk'=>['MAU-MILK-190','Reinigingsmelk','Vóór je serum'], 'cream'=>['MAU-DAY-50','Dagcrème','Na je serum']] as $type=>[$sku,$name,$step]) : ?>
                <label>
                    <input type="checkbox" name="mauyi_<?php echo esc_attr($type); ?>" value="yes" <?php checked(isset(MAUYI_ADDONS[$extras][$sku])); ?>>
                    <img width="42" height="55" src="https://mauyi.nl/jelly/<?php echo esc_attr(MAUYI_PRODUCTS[$sku]['image']); ?>.webp" alt="">
                    <span><?php echo esc_html($name); ?><small><?php echo esc_html($step.' · '.MAUYI_PRODUCTS[$sku]['volume']); ?></small></span>
                    <?php echo $captions['span.mauyi-change-'.$type]; ?>
                </label>
            <?php endforeach; ?>
            <p>Allebei erbij voor €58. Dat scheelt €4 vergeleken met apart toevoegen. Beide producten bevatten parfum.</p>
        </fieldset>
    </details>
    <?php echo $captions['p.mauyi-set-total']; ?>
    <span class="mauyi-confirm" role="status"></span>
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
        var summary = $('.mauyi-split');
        if (!summary.length) return;
        var pack = $('input[name="mauyi_choice"]:checked').val();
        var plan = $('input[name="mauyi_plan"]:checked').val();
        var milk = $('input[name="mauyi_milk"]').is(':checked');
        var cream = $('input[name="mauyi_cream"]').is(':checked');
        var extras = milk && cream ? 'both' : milk ? 'milk' : cream ? 'cream' : 'none';
        var ready = summary.attr('data-pack') === pack && summary.attr('data-plan') === plan && summary.attr('data-extras') === extras;
        if (!pending && ready) return;
        var payment = plan === 'deposit' ? summary.text() : $('.mauyi-whole').text();
        $('.mauyi-confirm').text(ready ? $('.mauyi-set-total').text() + ' ' + payment : 'Controleer je keuze. Het totaal is nog niet bijgewerkt.');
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
    $extras = $item['mauyi_extras'] ?? 'none';
    $plan = !empty($item['awcdp_deposit']['enable']) ? 'deposit' : 'full';
    $next = $pack === 'single' ? 'duo' : ($pack === 'duo' ? 'single' : 'duo');
    $title = ['single'=>'Een tweede flacon voor €42 extra', 'duo'=>'Je hebt het duo gekozen', 'trio'=>'Je hebt het trio gekozen'][$pack];
    $copy = ['single'=>'Met een tweede serum bespaar je €10 ten opzichte van twee losse flacons.', 'duo'=>'Je betaalt €47 per flacon. Liever één serum?', 'trio'=>'Je betaalt €44 per flacon. Liever twee serums?'][$pack];
    ?>
    <form method="post" class="mauyi-swap" action="https://mauyi.nl/kassa/start">
        <input type="hidden" name="plan" value="<?php echo esc_attr($plan); ?>">
        <input type="hidden" name="pack" value="<?php echo esc_attr($next); ?>">
        <input type="hidden" name="extras" value="<?php echo esc_attr($extras); ?>">
        <input type="hidden" name="from_cart" value="yes">
        <div>
            <strong><?php echo esc_html($title); ?></strong>
            <p><?php echo esc_html($copy); ?> <?php echo $extras !== 'none' ? 'De rest van je set blijft gelijk.' : 'Eén pakket op één adres.'; ?></p>
        </div>
        <button type="submit"><?php echo $next === 'duo' ? 'Kies het duo' : 'Kies 1 flacon'; ?> · €<?php echo mauyi_basket_total($next,$extras); ?> totaal</button>
    </form>
    <?php
});

add_action('woocommerce_thankyou', static function ($id) {
    $order = mauyi_fulfilment_order($id);
    if (!$order || !mauyi_fulfilment_paid($order)) return;
    ?>
    <aside class="mauyi-aftercare">
        <?php $extras = $order->get_meta('_mauyi_extras'); ?>
        <h2>Zo gebruik je je producten</h2>
        <p><?php echo in_array($extras,['milk','both'],true) ? 'Masseer de reinigingsmelk zacht in en spoel af met water.' : 'Reinig je gezicht en dep het droog.'; ?>
        Breng een dun laagje Jelly Serum aan. <?php echo in_array($extras,['cream','both'],true) ? 'Gebruik daarna de MAUYI Dagcrème.' : 'Gebruik daarna je eigen crème.'; ?> Sluit overdag af met zonbescherming.</p>
        <a href="https://mauyi.nl/routine?via=herhaal">Bekijk de volgorde voor ochtend en avond</a>
    </aside>
    <?php
}, 30);
