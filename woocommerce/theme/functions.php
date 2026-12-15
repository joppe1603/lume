<?php
defined('ABSPATH') || exit;

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
});

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('mauyi-store', get_stylesheet_uri(), [], '2.5.0');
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
function mauyi_thumbnail($item, $class = '') {
    $sku = isset($item['data']) ? $item['data']->get_sku() : '';
    if (!isset(MAUYI_PRODUCTS[$sku])) return '';
    $pack = mauyi_jelly_pack($item);
    $file = in_array($pack,['duo','trio'],true) ? $pack : MAUYI_PRODUCTS[$sku]['image'];
    return '<img src="https://mauyi.nl/jelly/'.esc_attr($file).'.webp" class="'.esc_attr($class).'" width="68" height="80" alt="">';
}
add_filter('woocommerce_cart_item_name', function ($name, $item) {
    if (is_cart() && mauyi_jelly_line($item) && ($item['mauyi_extras'] ?? 'none') !== 'none') {
        return $name . ' <span class="mauyi-volume">Verwijder je het serum, dan vervalt de hele set.</span>';
    }
    if (!is_checkout() || !($thumb = mauyi_thumbnail($item, 'mauyi-thumb'))) return $name;
    return $thumb . $name;
}, 20, 2);
add_filter('woocommerce_checkout_cart_item_quantity', static function ($html, $item) {
    $sku = isset($item['data']) ? $item['data']->get_sku() : '';
    if (!isset(MAUYI_PRODUCTS[$sku])) return $html;
    $pack = mauyi_jelly_pack($item);
    $caption = $pack && $pack !== 'single' ? '<span class="mauyi-volume">€'.MAUYI_JELLY_PACKS[$pack]['unit'].' per flacon</span>' : '';
    return '<span class="product-quantity">'.(int)$item['quantity'].' × '.esc_html(MAUYI_PRODUCTS[$sku]['volume']).'</span>'.$caption;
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

// Narrow displays stack the order review below the address fields. Show the
// same cart lines above them and let Woo replace this link with its fragments.
function mauyi_order_preview($total) {
    $items = '';
    foreach (WC()->cart->get_cart_contents() as $line) {
        $name = preg_replace('/^MAUYI\s+/i', '', $line['data']->get_name());
        $items .= '<span class="mauyi-preview-line">'.mauyi_thumbnail($line).
            '<span>'.(int)$line['quantity'].' × '.esc_html($name).'</span></span>';
    }
    return '<a class="mauyi-order-preview" href="#order_review_heading"><span class="mauyi-preview-items">'.$items.
        '</span><span class="mauyi-preview-sum"><strong>€'.esc_html($total).'</strong><span>Bekijk of wijzig</span></span></a>';
}
add_action('woocommerce_checkout_before_customer_details', static function () {
    $line = mauyi_current_line();
    if (!$line || !mauyi_cart_matches()) return;
    echo '<input type="hidden" name="mauyi_stats_consent" value="no">';
    echo mauyi_order_preview(mauyi_basket_total(mauyi_jelly_pack($line), $line['mauyi_extras'] ?? 'none'));
});

function mauyi_plan_captions($item) {
    $pack = mauyi_jelly_pack($item);
    if (!$pack) return [];
    $extras = $item['mauyi_extras'] ?? 'none';
    $total = mauyi_basket_total($pack,$extras);
    $parts=[];
    $saving = -$total;
    foreach (mauyi_basket($pack,$extras) as $sku=>$line) {
        $saving += MAUYI_PRODUCTS[$sku]['base'] * $line['quantity'];
    }
    foreach (array_keys(MAUYI_JELLY_PACKS) as $key) {
        $parts['b.mauyi-pack-'.$key] = '<b class="mauyi-pack-'.esc_attr($key).'">€'.mauyi_basket_total($key,$extras).'</b>';
    }
    $parts['p.mauyi-set-total'] = '<p class="mauyi-set-total" data-pack="'.esc_attr($pack).'" data-extras="'.esc_attr($extras).'" data-total="'.esc_attr($total).'"><strong>€'.$total.'</strong> incl. bezorging'.($saving?' · €'.$saving.' voordeel':'').'</p>';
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
    if ($line && mauyi_cart_matches()) {
        $fragments['a.mauyi-order-preview'] = mauyi_order_preview(mauyi_basket_total(mauyi_jelly_pack($line), $line['mauyi_extras'] ?? 'none'));
    }
    return $line ? $fragments + mauyi_plan_captions($line) : $fragments;
});

add_action('woocommerce_checkout_before_order_review', static function () {
    $item = mauyi_current_line();
    if (!$item || !($pack = mauyi_jelly_pack($item))) return;
    $extras = $item['mauyi_extras'] ?? 'none';
    $captions = mauyi_plan_captions($item);
    ?>
    <details class="mauyi-choice ma-edit-order">
    <summary>Aantal serums wijzigen</summary>
    <fieldset class="mauyi-options">
        <legend>Besteltotaal per keuze</legend>
        <?php foreach (MAUYI_JELLY_PACKS as $key=>$details) :
            $q = $details['quantity']; ?>
            <label>
                <input type="radio" name="mauyi_choice" value="<?php echo esc_attr($key); ?>" <?php checked($pack,$key); ?>>
                <span><?php echo $q === 1 ? '1 flacon' : $q.' flacons'; ?> <small><?php echo $q === 1 ? '30 ml' : $q.' × 30 ml · €'.$details['unit'].' per flacon'; ?></small></span>
                <?php echo $captions['b.mauyi-pack-'.$key]; ?>
            </label>
        <?php endforeach; ?>
    </fieldset>
    </details>
    <details class="mauyi-choice mauyi-addons">
        <summary>Reinigingsmelk en dagcrème</summary>
        <fieldset class="mauyi-options">
            <legend>Optioneel bij je serum</legend>
            <input type="hidden" name="mauyi_edit_extras" value="1">
            <?php foreach (['milk'=>['MAU-MILK-190','Reinigingsmelk','Vóór je serum'], 'cream'=>['MAU-DAY-50','Dagcrème','Na je serum']] as $type=>[$sku,$name,$step]) : ?>
                <label>
                    <input type="checkbox" name="mauyi_<?php echo esc_attr($type); ?>" value="yes" <?php checked(isset(MAUYI_ADDONS[$extras][$sku])); ?>>
                    <img width="42" height="55" src="https://mauyi.nl/jelly/<?php echo esc_attr(MAUYI_PRODUCTS[$sku]['image']); ?>.webp" alt="">
                    <span><?php echo esc_html($name); ?><small><?php echo esc_html($step.' · '.MAUYI_PRODUCTS[$sku]['volume']); ?></small></span>
                    <?php echo $captions['span.mauyi-change-'.$type]; ?>
                </label>
            <?php endforeach; ?>
            <p>Beide extra’s samen €<?php echo array_sum(MAUYI_ADDONS['both']); ?>. Ze bevatten parfum.</p>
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
    // No new identifiers. A closed tab, expired preference or withdrawn consent
    // must not carry a previously selected campaign onto a new purchase.
    function refreshStatsChoice() {
        var allowed = false;
        try {
            var choice = JSON.parse(localStorage.getItem('mauyi-cookie-consent') || 'null');
            if (choice && choice.version === '2026-12-15-basic' && choice.analytics === true) {
                var age = Date.now() - Date.parse(choice.updatedAt);
                allowed = Number.isFinite(age) && age >= 0 && age < 180 * 86400000 &&
                    !!sessionStorage.getItem('mauyi-entry-via');
            }
        } catch (_ignored) {}
        $('input[name="mauyi_stats_consent"]').val(allowed ? 'yes' : 'no');
    }
    refreshStatsChoice();
    $(window).on('storage pageshow focus', refreshStatsChoice);
    $('form.checkout').on('checkout_place_order', refreshStatsChoice);
    var pending = false;
    function holdOrder() {
        $('#place_order:enabled').attr('data-mauyi-hold', 'yes').prop('disabled', true);
    }
    $(document.body).on('change', '.mauyi-options input', function () {
        pending = true;
        $('.mauyi-confirm').removeClass('mauyi-review-error').text('Je totaal wordt bijgewerkt…');
        holdOrder();
        $(document.body).trigger('update_checkout');
    }).on('updated_checkout', function () {
        var summary = $('.mauyi-set-total');
        if (!summary.length) return;
        var pack = $('input[name="mauyi_choice"]:checked').val();
        var milk = $('input[name="mauyi_milk"]').is(':checked');
        var cream = $('input[name="mauyi_cream"]').is(':checked');
        var extras = milk && cream ? 'both' : milk ? 'milk' : cream ? 'cream' : 'none';
        var ready = summary.attr('data-pack') === pack && summary.attr('data-extras') === extras;
        if (!pending && ready) return;
        $('.mauyi-confirm').toggleClass('mauyi-review-error', !ready)
            .text(ready ? summary.text() : 'Je keuze is niet bijgewerkt. Kies opnieuw of vernieuw de pagina.');
        if (ready) {
            // Never enable a replacement button that Woo or a gateway disabled.
            $('#place_order[data-mauyi-hold="yes"]').removeAttr('data-mauyi-hold').prop('disabled', false);
        } else {
            holdOrder();
        }
        pending = !ready;
    });
});
JS
    );
}, 60);

// Woo replaces .cart_totals when a line is removed. Keep the optional switch
// inside that fragment so it cannot silently restore a removed companion.
add_action('woocommerce_after_cart_totals', static function () {
    $item = mauyi_current_line();
    if (!$item || !($pack = mauyi_jelly_pack($item)) || !mauyi_cart_matches()) return;
    $extras = $item['mauyi_extras'] ?? 'none';
    $plan = 'full';
    $next = $pack === 'single' ? 'duo' : ($pack === 'duo' ? 'single' : 'duo');
    $current_total = mauyi_basket_total($pack,$extras);
    $next_total = mauyi_basket_total($next,$extras);
    $title = $pack === 'single' ? 'Tweede serum voor €'.($next_total-$current_total).' extra'
        : MAUYI_JELLY_PACKS[$pack]['quantity'].' serums · €'.MAUYI_JELLY_PACKS[$pack]['unit'].' per flacon';
    $copy = $pack === 'single' ? 'Met twee flacons betaal je €'.MAUYI_JELLY_PACKS['duo']['unit'].' per stuk.'
        : 'Je kunt ook kiezen voor '.($next === 'single' ? 'één serum.' : 'twee serums.');
    ?>
    <form method="post" class="mauyi-swap" action="https://mauyi.nl/kassa/start">
        <input type="hidden" name="plan" value="<?php echo esc_attr($plan); ?>">
        <input type="hidden" name="pack" value="<?php echo esc_attr($next); ?>">
        <input type="hidden" name="extras" value="<?php echo esc_attr($extras); ?>">
        <input type="hidden" name="from_cart" value="yes">
        <div>
            <strong><?php echo esc_html($title); ?></strong>
            <p><?php echo esc_html($copy); ?> <?php echo $extras !== 'none' ? 'Je extra’s blijven in je winkelmand.' : ''; ?></p>
        </div>
        <button type="submit"><?php echo $next === 'duo' ? 'Kies 2 serums' : 'Kies 1 serum'; ?><?php echo $extras !== 'none' ? ' met extra’s' : ''; ?> · <span>€<?php echo $next_total; ?> totaal</span></button>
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

// Preserve native gateway callbacks, but distinguish this payment from the order price.
function ma_receipt_label($translated,$original){
    return $original==='Total:'?'Deze termijn:':$translated;
}
function ma_receipt_date(){return 'j F Y';}
function ma_receipt_cleanup(){
    remove_filter('gettext_woocommerce','ma_receipt_label',55);
    remove_filter('woocommerce_date_format','ma_receipt_date',55);
}
add_action('woocommerce_before_thankyou',static function($id){
    if (!function_exists('ma_sale_parent'))return;
    $payment=wc_get_order($id);
    if (!ma_sale_parent($payment))return;
    add_filter('woocommerce_date_format','ma_receipt_date',55);
    if($payment->get_type()==='awcdp_payment')add_filter('gettext_woocommerce','ma_receipt_label',55,2);
    // End the label change before the gateway and the full order totals are rendered.
    add_action('woocommerce_thankyou_'.$payment->get_payment_method(),'ma_receipt_cleanup',-9999,0);
});
add_action('woocommerce_thankyou','ma_receipt_cleanup',-9999,0);
add_filter('woocommerce_thankyou_order_received_text',static function($message,$order){
    if(!function_exists('ma_sale_parent')||!($root=ma_sale_parent($order)))return $message;
    if($root->has_status('cancelled') && !$root->get_date_paid())return 'Deze bestelling is geannuleerd. Bij een afschrijving helpen we je via hallo@mauyi.nl. Plaats in dat geval geen nieuwe bestelling.';
    if($root->has_status(['cancelled','refunded']) || (float)$root->get_total_refunded()>0)
        return 'Voor deze bestelling is een wijziging verwerkt. Controleer je e-mail of neem contact op met Clamz.';
    if(!$order->has_status(['processing','completed','partially-paid'])||!mauyi_fulfilment_paid($root))
        return 'We hebben je bestelling ontvangen en wachten nog op de betaalbevestiging. Start geen tweede betaling als het bedrag al is afgeschreven.';
    if(ma_invoice_purchase($root))return ma_invoice_information($root);
    $total=(int)round(100*(float)$root->get_total());
    $got=mauyi_collected_cents($root);
    $format=static fn($value)=>'€'.number_format($value/100,2,',','.');
    if ($total>0&&$got*2===$total&&$root->get_meta('_mauyi_sale_plan')==='deposit')
        return 'Je hebt '.$format($got).' van '.$format($total).' betaald. Pas na levering krijg je een betaalverzoek voor de overige '.$format($total-$got).'.';
    if($total>0&&$got===$total)return 'Je bestelling van '.$format($total).' is volledig betaald. Er staat geen bedrag meer open.';
    return $message;
},25,2);
// The parent order table already contains both instalments. AWCDP otherwise
// appends a duplicate English payment schedule and a pending balance.
add_filter('awcdp_thankyou_show_partial_payments_details',static function($show,$order){
    if(!function_exists('ma_sale_parent')||!ma_sale_parent($order))return $show;
    return $order->get_meta('_mauyi_sale_plan')==='deposit'?false:$show;
},20,2);
add_filter('woocommerce_order_item_permalink',static function($link,$line,$order){
    if(!function_exists('ma_sale_parent')||!ma_sale_parent($order)||!is_callable([$line,'get_product']))return $link;
    $product=$line->get_product();
    if(!$product)return $link;
    $routes=['MAU-JELLY-30'=>'jelly-serum','MAU-MILK-190'=>'reinigingsmelk','MAU-DAY-50'=>'dagcreme'];
    $slug=$routes[$product->get_sku()]??null;
    return $slug?'https://mauyi.nl/products/'.$slug:$link;
},25,3);

// Keep Woo's checks on the order key, guest email and the payment session.
// Amounts and order numbers are shown only on the verified payment form.
function ma_balance_page_payment(){
    if(!function_exists('is_checkout_pay_page') || !is_checkout_pay_page() || !isset($_GET['pay_for_order'],$_GET['key']) || !is_string($_GET['key']))return false;
    $id=absint(get_query_var('order-pay'));
    if(!$id)return false;
    $payment=wc_get_order($id);
    if(!$payment || $payment->get_type()!=='awcdp_payment'
        || $payment->get_meta('_awcdp_deposits_payment_type')!=='second_payment'
        || !$payment->get_order_key() || !hash_equals($payment->get_order_key(),wc_clean(wp_unslash($_GET['key']))))return false;
    $root=ma_sale_parent($payment);
    return $root && $root->get_meta('_mauyi_sale_plan')==='deposit'?$payment:false;
}
add_filter('woocommerce_endpoint_order-pay_title',static function($title){
    return ma_balance_page_payment()?'Tweede betaling':$title;
});
add_filter('pre_do_shortcode_tag',static function($result,$tag){
    if($result!==false || $tag!=='woocommerce_checkout' || !($payment=ma_balance_page_payment()) || $payment->needs_payment())return $result;
    return '<div class="woocommerce"><div class="woocommerce-info" role="status">Via deze link kun je nu niets betalen. Heb je al betaald? Je hoeft niets meer te doen. Bij een aanbetaling krijg je pas na levering een betaalverzoek. Vragen? <a href="mailto:hallo@mauyi.nl">Mail MAUYI</a>.</div></div>';
},20,2);
add_filter('awcdp_deposits_partial_payment_name',static function($name,$payment,$parent){
    if(!ma_sale_parent(wc_get_order($parent)))return $name;
    return match($payment['type']??''){
        'deposit'=>'Aanbetaling voor bestelling '.absint($parent),
        'second_payment'=>'Restbetaling voor bestelling '.absint($parent),
        default=>$name
    };
},20,3);
add_filter('woocommerce_pay_order_button_text',static function($text){
    if(!($payment=ma_balance_page_payment()))return $text;
    return 'Betaal €'.number_format((float)$payment->get_total(),2,',','.');
});
add_action('before_woocommerce_pay_form',static function($order){
    if(!($payment=ma_balance_page_payment()) || $payment->get_id()!==$order->get_id())return;
    $root=ma_sale_parent($order);
    $format=static fn($amount)=>'€'.number_format((float)$amount,2,',','.');
    echo '<p class="ma-balance-summary">Je hebt '.$format(mauyi_collected_cents($root)/100).' van '.$format($root->get_total()).' betaald aan Clamz voor bestelling '.esc_html($root->get_order_number()).'. Na deze betaling staat er niets meer open.</p>';
    add_filter('woocommerce_get_order_item_totals', static function($rows,$display)use($order){
        if($display->get_id()!==$order->get_id() || !is_array($rows))return $rows;
        foreach($rows as $key=>$row){
            if(str_starts_with((string)$key,'fee_'))$rows[$key]['label']='Restbetaling';
            if($key==='order_total')$rows[$key]['label']='Nu te betalen';
        }
        return $rows;
    },999,2);
},10,1);
add_filter('gettext_woocommerce',static function($translated,$text){
    if($text==='To view this page, you must either %1$slogin%2$s or verify the email address associated with the order.'){
        if(ma_balance_page_payment())return 'Vul het e-mailadres van je bestelling in om het resterende bedrag te bekijken en te betalen.';
        if(ma_second_payment_return())return 'Vul voor je betaaloverzicht het e-mailadres van je bestelling in.';
    }
    return $translated;
},30,2);

function ma_second_payment_return(){
    if(!function_exists('is_order_received_page') || !is_order_received_page()
        || !isset($_GET['key']) || !is_string($_GET['key']))return false;
    $id=absint(get_query_var('order-received'));
    $payment=$id?wc_get_order($id):false;
    return $payment && $payment->get_type()==='awcdp_payment'
        && $payment->get_meta('_awcdp_deposits_payment_type')==='second_payment' && $payment->get_order_key()
        && hash_equals($payment->get_order_key(),wc_clean(wp_unslash($_GET['key'])))
        && ma_sale_parent($payment);
}
add_filter('woocommerce_endpoint_order-received_title',static function($title){
    return ma_second_payment_return()?'Betaaloverzicht':$title;
});
add_filter('woocommerce_thankyou_order_received_text',static function($message,$order){
    if(!$order && ma_second_payment_return())return 'Controleer hier de status van je tweede betaling. Is er al een bedrag afgeschreven? Betaal dan niet nog een keer.';
    return $message;
},26,2);

// The retry screen uses the existing, unpaid order. No supplemental gateway
// fees are sold by this shop. Keep WordPress admin endpoints off the public route.
add_action('wp_enqueue_scripts',static function(){
    if(!function_exists('is_checkout_pay_page') || !is_checkout_pay_page())return;
    $order=wc_get_order(absint(get_query_var('order-pay')));
    if(!$order || !ma_sale_parent($order))return;
    foreach(WC()->payment_gateways()->payment_gateways() as $id=>$gateway){
        if($gateway->enabled!=='yes'||!str_starts_with($id,'mollie_wc_gateway_'))continue;
        $settings=get_option($id.'_settings',[]);
        if(!in_array($settings['payment_surcharge']??'no_fee',['no_fee',''],true))return;
    }
    wp_dequeue_script('gatewaySurcharge');
},9999);
add_filter('gettext_mollie-payments-for-woocommerce',static function($translated,$text){
    $labels=[
        'Order cancelled'=>'Bestelling geannuleerd',
        ', payment pending.'=>' · Betaling in behandeling',
        'Your payment was not successful. Please complete your order with a different payment method.'=>'De betaling is niet gelukt. Controleer eerst of er geld is afgeschreven. Zo niet, probeer het hieronder opnieuw.',
        'You have cancelled your payment. Please complete your order with a different payment method.'=>'Je hebt de betaling afgebroken. Je kunt deze bestelling hieronder alsnog betalen.',
        'We could not check the status of your earlier payment. Please try again in a moment.'=>'We kunnen je vorige betaling nog niet controleren. Wacht even voordat je opnieuw betaalt.',
        'Payment failed due to: Mollie is out of service. Please try again later.'=>'Betalen is tijdelijk niet mogelijk. Probeer het later opnieuw.',
    ];
    return $labels[$text]??$translated;
},30,2);
add_filter('woocommerce_endpoint_order-pay_title',static function($title){
    if(!is_checkout_pay_page()||ma_balance_page_payment())return $title;
    return 'Betaling afronden';
},30);
add_filter('woocommerce_pay_order_button_text',static function($text){
    if(!is_checkout_pay_page()||ma_balance_page_payment() || !is_string($_GET['key']??null))return $text;
    $order=wc_get_order(absint(get_query_var('order-pay')));
    if(!$order||!ma_sale_parent($order)||!$order->get_order_key()
        || !hash_equals($order->get_order_key(),wc_clean(wp_unslash($_GET['key']))) || $order->get_currency()!=='EUR')return $text;
    return 'Betaal €'.number_format((float)$order->get_total(),2,',','.');
},30);
