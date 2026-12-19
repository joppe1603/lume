<?php
/** Plugin Name: MAUYI winkel en verkooproutes */
defined('ABSPATH') || exit;

function mauyi_is_open() {
    return get_option('mauyi_sales_open') === 'yes' && wp_get_environment_type() === 'production'
        && function_exists('ma_legal_current') && ma_legal_current()
        && function_exists('ma_withdraw_limit') && ma_withdraw_limit()
        && get_option('mollie-payments-for-woocommerce_test_mode_enabled') === 'no'
        && str_starts_with((string)get_option('mollie-payments-for-woocommerce_live_api_key'), 'live_');
}

// The public Woo host also runs with WP_ENVIRONMENT_TYPE=staging. A remote
// environment is never a payment sandbox for a visitor, even with a saved cart.
function mauyi_public_store_request() {
    return wp_get_environment_type() !== 'local' && PHP_SAPI !== 'cli'
        && !(defined('WP_CLI') && WP_CLI) && !wp_doing_cron()
        && (!is_admin() || wp_doing_ajax());
}
function mauyi_shop_permitted() {
    if (!mauyi_public_store_request()) return true;
    static $checking = false;
    if ($checking || !function_exists('ma_can_take_orders')) return false;
    // Do not call get_available_payment_gateways() from its own filter.
    $checking = true;
    try {
        return ma_can_take_orders() === true;
    } catch (Throwable $unavailable) {
        return false;
    } finally {
        $checking = false;
    }
}
function mauyi_shop_closed_response($ajax = false) {
    nocache_headers();
    if ($ajax || wp_doing_ajax()) {
        wp_send_json_error(['message'=>'Bestellen is tijdelijk niet mogelijk.'], 403);
        exit;
    }
    // A fixed public target also works when WordPress is served on the origin host.
    wp_redirect('https://mauyi.nl/shop', in_array($_SERVER['REQUEST_METHOD'] ?? 'GET',['GET','HEAD'],true) ? 302 : 303);
    exit;
}
// WC_Form_Handler consumes cart and payment POSTs on wp_loaded. Run before
// session restoration or form processing, including admin-ajax front-end aliases.
add_action('wp_loaded', static function () {
    if (!mauyi_public_store_request()) return;
    $actions = ['add_to_cart','remove_from_cart','get_refreshed_fragments','update_shipping_method',
        'apply_coupon','remove_coupon','update_order_review','checkout','mauyi_one_cart'];
    $wc = $_GET['wc-ajax'] ?? $_POST['wc-ajax'] ?? '';
    $admin = $_POST['action'] ?? $_GET['action'] ?? '';
    $ajax = (is_string($wc) && in_array(sanitize_key(wp_unslash($wc)), $actions, true))
        || (wp_doing_ajax() && is_string($admin) && str_starts_with($admin, 'woocommerce_')
            && in_array(substr($admin, 12), $actions, true));
    $form = array_intersect(['add-to-cart','remove_item','undo_item','apply_coupon','remove_coupon',
        'update_cart','woocommerce_checkout_place_order','woocommerce-process-checkout-nonce',
        'woocommerce_pay','woocommerce-pay-nonce','pay_for_order'],array_keys($_GET + $_POST));
    if (($ajax || $form) && !mauyi_shop_permitted()) mauyi_shop_closed_response($ajax);
}, -100);
add_action('template_redirect', static function () {
    if (!mauyi_public_store_request()) return;
    $path = trim(strtolower(rawurldecode((string)wp_parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH))),'/');
    $path = preg_replace('~^kassa(?:/|$)~','',$path);
    if ((function_exists('is_order_received_page') && is_order_received_page())
        || preg_match('~^(?:(?:afrekenen|checkout)/)?(?:order-received|bestelling-ontvangen)(?:/|$)~D',$path)) return;
    // The bare mount also carries WC provider callbacks. A callback argument
    // does not change a cart, payment or checkout page into a webhook.
    if ($path === '' && (isset($_GET['wc-api']) || isset($_GET['wc-ajax']))) return;
    $checkout = (defined('MAUYI_MOUNTED') && $path === '')
        || preg_match('~^(?:winkelmand|cart|afrekenen|checkout|start|order-pay|bestelling-betalen)(?:/|$)~D',$path)
        || (function_exists('is_cart') && is_cart()) || (function_exists('is_checkout') && is_checkout())
        || (function_exists('is_wc_endpoint_url') && is_wc_endpoint_url('order-pay'));
    if ($checkout && !mauyi_shop_permitted()) {
        mauyi_shop_closed_response();
    }
}, -100);
add_filter('woocommerce_add_to_cart_validation', static function ($valid) {
    return $valid && mauyi_shop_permitted();
}, 1);
add_action('woocommerce_checkout_process', static function () {
    if (!mauyi_shop_permitted()) throw new Exception('Bestellen is tijdelijk niet mogelijk.');
}, -100);

// MAUYI only supports the classic checkout. Block the Store API checkout
// before it creates a draft. Do not affect legal, consent or provider routes.
function mauyi_store_api_gate($result, $server, $request) {
    if (!mauyi_public_store_request()) return $result;
    $route = $request->get_route();
    $paths = [$route];
    if (preg_match('~^/(?:wc/store/(?:v[0-9]+/)?batch|batch/v[0-9]+)/?$~iD',$route)) {
        foreach ((array)$request->get_param('requests') as $part) {
            if (is_array($part) && is_string($part['path'] ?? null)) {
                $paths[] = (string)wp_parse_url($part['path'],PHP_URL_PATH);
            }
        }
    }
    foreach ($paths as $path) {
        if (!preg_match('~^/wc/store/(?:v[0-9]+/)?(cart|checkout)(?:/|$)~iD',$path,$match)) continue;
        if (strtolower($match[1]) === 'checkout' || !mauyi_shop_permitted()) {
            return new WP_Error('mauyi_store_unavailable','Gebruik de winkel op mauyi.nl.',['status'=>403]);
        }
    }
    return $result;
}
add_filter('rest_pre_dispatch','mauyi_store_api_gate',-100,3);
add_filter('rest_request_before_callbacks','mauyi_store_api_gate',-100,3);

add_action('init', function () {
    if (!is_blog_installed() || get_option('mauyi_interest_version') === '3') return;
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    $table = $wpdb->prefix . 'mauyi_interest';
    dbDelta("CREATE TABLE $table (
        id bigint unsigned NOT NULL AUTO_INCREMENT,
        email varchar(254) NOT NULL,
        source varchar(90) NOT NULL,
        pack varchar(8) NOT NULL DEFAULT '',
        extras varchar(8) NOT NULL DEFAULT '',
        placement varchar(24) NOT NULL DEFAULT '',
        created_at datetime NOT NULL,
        cancel_hash char(64) NOT NULL,
        PRIMARY KEY  (id),
        UNIQUE KEY email (email),
        UNIQUE KEY cancel_hash (cancel_hash)
    ) " . $wpdb->get_charset_collate() . ';');
    $columns = $wpdb->get_col("SHOW COLUMNS FROM $table");
    if (in_array('pack',$columns,true) && in_array('placement',$columns,true) && in_array('extras',$columns,true)) update_option('mauyi_interest_version', '3');
});

function mauyi_public_offers() {
    $offers = [];
    foreach (['single','duo','trio'] as $pack) {
        foreach (['none','milk','cream','both'] as $extras) $offers[$pack.'-'.$extras] = false;
    }
    try {
        if (!function_exists('ma_can_take_orders') || ma_can_take_orders() !== true
            || !function_exists('mauyi_offer_stock')) return $offers;
        $stock = mauyi_offer_stock();
        $checked = [];
        foreach ($offers as $key=>$_) {
            [$pack,$extras] = explode('-', $key, 2);
            $spec = mauyi_basket($pack,$extras);
            $checked[$key] = !empty($spec);
            foreach ($spec as $sku=>$line) {
                if (($stock[$sku][$line['quantity']] ?? false) !== true) {
                    $checked[$key] = false;
                    break;
                }
            }
        }
        return $checked['single-none'] ? $checked : $offers;
    } catch (Throwable $unavailable) {
        return $offers;
    }
}

add_action('rest_api_init', function () {
    register_rest_route('mauyi/v1', '/availability', [
        'methods' => 'GET', 'permission_callback' => '__return_true',
        'callback' => function () {
            $offers = mauyi_public_offers();
            $open = $offers['single-none'];
            return [
                'sales'=>$open,
                'reminders'=>$open && function_exists('mauyi_reminder_available') && mauyi_reminder_available(),
                'withdrawals'=>function_exists('ma_withdraw_limit') && ma_withdraw_limit(),
                'offers'=>$offers,
            ];
        }
    ]);
    register_rest_route('mauyi/v1', '/interest', [
        'methods'=>'POST', 'permission_callback'=>'__return_true',
        'callback'=>static fn()=>new WP_Error('closed','Aanmelden is gesloten.',['status'=>410]),
    ]);
    register_rest_route('mauyi/v1', '/unsubscribe', [
        'methods' => 'POST', 'permission_callback' => '__return_true',
        'callback' => function ($request) {
            global $wpdb;
            $token = $request->get_param('token');
            if (!is_string($token) || !preg_match('/^[a-f0-9]{52}$/', $token)) return new WP_Error('token', 'Deze afmeldlink is ongeldig.', ['status' => 400]);
            $ok = $wpdb->delete($wpdb->prefix . 'mauyi_interest', ['cancel_hash' => hash('sha256', $token)]);
            if ($ok === false) return new WP_Error('storage', 'Probeer het later opnieuw.', ['status' => 503]);
            return ['ok' => true];
        }
    ]);
});

add_action('admin_menu', function () {
    $screen = add_submenu_page('woocommerce', 'Verkooproutes', 'Verkooproutes', 'manage_woocommerce', 'mauyi-interest', 'mauyi_interest_report');
    if ($screen) {
        add_action('admin_enqueue_scripts', function ($hook) use ($screen) {
            if ($hook === $screen) mauyi_interest_assets();
        });
    }
});

// Keep all outgoing WooCommerce messages and merchant notifications inside the test environment.
add_filter('pre_wp_mail', function ($result,$attrs) {
    if (mauyi_is_open()) return $result;
    if (wp_get_environment_type()==='production' && function_exists('ma_is_withdraw_receipt') && ma_is_withdraw_receipt($attrs)) return $result;
    return true;
},10,2);
add_filter('woocommerce_available_payment_gateways', function ($gateways) {
    if (!mauyi_is_open()) {
        $test = get_option('mollie-payments-for-woocommerce_test_mode_enabled') === 'yes';
        foreach (array_keys($gateways) as $key) if (!$test || !str_starts_with($key, 'mollie_wc_gateway_')) unset($gateways[$key]);
    }
    return $gateways;
});
// Apply this after gateway extensions, including archived installment retries.
add_filter('woocommerce_available_payment_gateways', static function ($gateways) {
    return mauyi_shop_permitted() ? $gateways : [];
}, PHP_INT_MAX);
// Only these public campaign names can leave the link builder. No user-supplied suffixes.
function mauyi_entry_campaigns() {
    $base = [
        'eerste-flacon', 'samen', 'trio', 'ochtend', 'wastafel', 'reinigen', 'dagcreme',
        'routinekaart', 'onder-makeup', 'prijscheck',
        'collectie', 'gezicht', 'haar', 'lichaam', 'makeup', 'geur',
        'minis', 'cadeau', 'vitamine-c', 'krullen', 'tintkeuze', 'cremes',
    ];
    $standard = array_merge(['etiket'], $base);
    return [
        'instagram' => array_merge($standard, ['middag']),
        'tiktok' => $standard,
        'meta' => array_merge(['etiketcheck'], $base, ['textuur', 'geltextuur', 'plek-gel', 'etiket', 'drie-stappen', 'duo']),
        'google' => array_merge($standard, ['merk', 'koop-gel', 'koop-ochtend']),
        'ads' => $standard,
    ];
}

// Kept in sync with lib/entry-sources.ts by tests/entry-sources.cjs.
// The first source can be attached to a WooCommerce order. Never retain free text.
function mauyi_entry_labels() {
    static $labels = null;
    if ($labels !== null) return $labels;
    $labels = [
        'product', 'homepage', 'routine', 'ingredients', 'faq', 'science', 'community', 'press',
        'philosophy', 'waarom-mauyi', 'alternatives', 'hyaluronzuur-serum-gids',
        'huidverzorging-routine-ochtend-avond', 'huidbarriere-herstellen', 'aankondiging',
        'bewaard', 'menu', 'serumtest', 'journal', 'hub', 'hub-tabel', 'hub-balk', 'product-balk',
        'home-hero', 'home-quiz', 'home-final', 'home-balk', 'home-duo', 'hub-prijs',
        'samen', 'gedeeld', 'gedeeld-duo', 'gedeeld-trio', 'gedeeld-routine', 'routinekaart', 'herhaal',
        'lancering', 'lancering-duo', 'lancering-trio', 'lancering-milk', 'lancering-cream', 'lancering-both',
        'home-trio', 'home-routine', 'reinigingsmelk', 'dagcreme', 'routine-set', 'ochtendroutine',
        'home-prijs', 'home-single', 'dagtech',
        'journal-hyaluronzuur-serum-gids', 'journal-huidverzorging-routine-ochtend-avond', 'journal-huidbarriere-herstellen',
        'gids-ochtend-of-avond', 'gids-met-niacinamide', 'gids-met-retinol', 'gids-onder-make-up', 'gids-mannen',
        'gids-serum-of-creme', 'gids-vochtarme-huid', 'gids-winter', 'gids-vette-huid', 'gids-gel-serum',
        'vs-the-ordinary', 'vs-cerave', 'vs-la-roche-posay', 'vs-vichy', 'vs-neutrogena', 'vs-paulas-choice', 'vs-indeed-labs',
        'meta-test',
    ];
    foreach ($labels as $tag) {
        if (str_starts_with($tag, 'gids-') || str_starts_with($tag, 'vs-')) $labels[] = $tag.'-balk';
    }
    $campaigns = mauyi_entry_campaigns();
    $campaigns['ig'] = $campaigns['instagram'];
    foreach ($campaigns as $channel => $names) {
        foreach ($names as $name) $labels[] = $channel.'-'.$name;
    }
    foreach (['lancering-a', 'lancering-b', 'mail-keuze', 'mail-mandje', 'mail-herhaal'] as $prefix) {
        foreach (['single','duo','trio'] as $pack) {
            foreach (['none','milk','cream','both'] as $extras) $labels[] = $prefix.'-'.$pack.'-'.$extras;
        }
    }
    return $labels;
}

function mauyi_entry_source($source) {
    return is_string($source) && in_array($source, mauyi_entry_labels(), true) ? $source : 'product';
}
add_action('woocommerce_checkout_create_order', function ($order) {
    if (!mauyi_shop_permitted()) throw new Exception('Bestellen is tijdelijk niet mogelijk.');
    // Opening the cart is not consent to attach a campaign to a later order.
    // The same-origin checkout checks the current statistics choice again before submit.
    $source = 'product';
    if (WC()->session && ($_POST['mauyi_stats_consent'] ?? null) === 'yes') {
        $source = mauyi_entry_source(WC()->session->get('mauyi_source', 'product'));
    }
    $order->update_meta_data('_mauyi_herkomst', $source);
    if (!mauyi_is_open()) $order->update_meta_data('_mauyi_testorder', 'yes');
});
add_filter('wp_robots', function ($robots) {
    if (!mauyi_is_open()) { $robots['noindex'] = true; unset($robots['index']); }
    return $robots;
});
add_action('wp_body_open', function () {
    if (!mauyi_is_open()) echo '<div class="mauyi-testnotice">Testwinkel · Gebruik testgegevens. Er wordt niets afgeschreven of verzonden.</div>';
});
add_filter('woocommerce_checkout_fields', function ($fields) {
    unset($fields['billing']['billing_company']);
    $fields['billing']['billing_phone']['required'] = true;
    return $fields;
});


add_filter('gettext_deposits-partial-payments-for-woocommerce', function ($translation,$text) {
    $labels = [
        'Pay Deposit'=>'Aanbetalen', 'Pay full amount'=>'Volledig betalen',
        'Deposit Amount'=>'Aanbetaling', 'Deposit Amount:'=>'Aanbetaling:',
        'payable in deposit'=>'nu te betalen', 'Future payments'=>'Na levering',
        'Payment schedule'=>'Betalingsschema', 'Partial Payments'=>'Deelbetalingen',
        'Partially Paid'=>'Gedeeltelijk betaald', 'Deposit'=>'Aanbetaling', 'Future Payment'=>'Restbetaling',
    ];
    return $labels[$text] ?? $translation;
},10,2);

add_action('woocommerce_admin_order_data_after_order_details', function ($order) {
    if ($order->get_parent_id()) return;
    if ($order->get_meta('_mauyi_herkomst')) echo '<p><strong>Ingang op MAUYI</strong> '.esc_html($order->get_meta('_mauyi_herkomst')).'</p>';
    $auto=function_exists('ma_auto_mode')&&ma_auto_mode();
    echo '<div class="order_data_column" style="width:100%;margin-top:16px"><h4>MAUYI · '.($auto?'Automatische verwerking':'Handmatige verzending').'</h4>';
    if (!mauyi_is_open() || $order->get_meta('_mauyi_testorder') === 'yes') {
        echo '<p>Testorder. Plaats hiervoor geen leveranciersorder.</p></div>';return;
    }
    if($auto){
        $issue=ma_auto_issues()[$order->get_meta('_ma_sale_issue')]??'';
        echo '<p>'.esc_html($issue ?: (ma_auto_active() ? 'De automatische controles bewaken deze bestelling. Stuur deze niet zelf naar de leverancier.' : 'Automatische verwerking staat stil. Controleer de winkelinstellingen.')).'</p></div>';
        return;
    }
    if ($order->get_meta('_mauyi_sale_plan')==='full') {
        echo '<p>Automatische verwerking is gepauzeerd. Controleer de betaalstatus, dekking en eventuele leveranciersreferentie. Maak geen tweede bestelling aan.</p></div>';
        return;
    }
    echo '<p>Oud betaalplan. Controleer de bestaande order, bijschrijving en leveranciersreferentie. Alleen voor een openstaand bedrag uit een eerdere deelbetaling geldt de afspraak over betaling na levering.</p></div>';
});

add_action('template_redirect', function () {
    if (!defined('MAUYI_MOUNTED')) return;
    remove_action('template_redirect','redirect_canonical');
    $path = rtrim((string)wp_parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH),'/');
    if ($path === '/kassa' && empty($_GET) && $_SERVER['REQUEST_METHOD'] === 'GET') {
        wp_safe_redirect(wc_get_cart_url());exit;
    }
    if ($path === '/kassa/start') {
        if (!mauyi_shop_permitted()) mauyi_shop_closed_response();
        $choice = $_POST['plan'] ?? '';
        $pack = $_POST['pack'] ?? 'single';
        $extras = $_POST['extras'] ?? 'none';
        if ($_SERVER['REQUEST_METHOD'] !== 'POST' || $choice !== 'full' || !mauyi_basket($pack, $extras)) {
            wp_safe_redirect('https://mauyi.nl/products/jelly-serum');exit;
        }
        $product_id = wc_get_product_id_by_sku('MAU-JELLY-30');
        $product = wc_get_product($product_id);
        if (!$product || !$product->is_purchasable() || !$product->is_in_stock()) {
            wp_die('Dit serum is momenteel niet beschikbaar.', '', ['response'=>409]);
        }
        if (!mauyi_set_jelly_pack($product_id, $pack, $choice, $extras)) wp_die('Deze combinatie is nu niet beschikbaar. Kies opnieuw op de serumpagina.', '', ['response'=>409]);
        if (($_POST['from_cart'] ?? '') !== 'yes' || !WC()->session->get('mauyi_first_pack')) {
            WC()->session->set('mauyi_first_pack', $pack);
            WC()->session->set('mauyi_first_extras', $extras);
            WC()->session->set('mauyi_source', mauyi_entry_source(wp_unslash($_POST['via'] ?? 'product')));
        }
        WC()->cart->set_session();
        wp_safe_redirect(wc_get_checkout_url(),303);exit;
    }
}, 0);

// WooCommerce also generates customer links from admin, email and background jobs.
function mauyi_checkout_link($url) {
    if (defined('MAUYI_MOUNTED')) return $url;
    $parts = wp_parse_url($url);
    if (empty($parts['path']) || !str_starts_with($parts['path'], '/afrekenen/')) return $url;
    return 'https://mauyi.nl/kassa'.rtrim($parts['path'],'/').(isset($parts['query']) ? '?'.$parts['query'] : '');
}
add_filter('woocommerce_get_checkout_payment_url','mauyi_checkout_link');
add_filter('woocommerce_get_checkout_order_received_url','mauyi_checkout_link');

// Keep old public storefront bookmarks connected to the brand, including payment return links.
add_action('template_redirect', function () {
    if (defined('MAUYI_MOUNTED') || $_SERVER['REQUEST_METHOD'] !== 'GET' || isset($_GET['wc-api']) || isset($_GET['wc-ajax']) || (is_preview() && current_user_can('edit_products'))) return;
    if (is_product() || is_shop() || is_front_page()) {
        wp_redirect('https://mauyi.nl/products/jelly-serum',302);exit;
    }
    if (is_checkout() || is_cart()) {
        $path = (string)wp_parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
        $query = (string)wp_parse_url($_SERVER['REQUEST_URI'],PHP_URL_QUERY);
        wp_redirect('https://mauyi.nl/kassa'.rtrim($path,'/').($query ? '?'.$query : ''),302);exit;
    }
}, 1);

add_filter('woocommerce_return_to_shop_redirect',function(){ return 'https://mauyi.nl/products/jelly-serum'; });
add_filter('woocommerce_cart_item_permalink',function($link,$line){
    $main = mauyi_current_line();
    $pack = mauyi_jelly_pack($main) ?: 'single';
    $extras = $main['mauyi_extras'] ?? 'none';
    $args = [];
    if ($pack !== 'single') $args['set'] = $pack;
    if ($extras !== 'none') $args['extra'] = $extras;
    return add_query_arg($args,'https://mauyi.nl/products/jelly-serum');
}, 10, 2);
add_filter('woocommerce_breadcrumb_defaults',function($args){$args['home']='MAUYI';return $args;});

// Next.js serves these three public paths without a trailing slash. Avoid an
// extra 308 round trip, particularly on each checkout review POST.
add_filter('woocommerce_ajax_get_endpoint', static function ($url) {
    return defined('MAUYI_MOUNTED') ? str_replace('/kassa/?wc-ajax=', '/kassa?wc-ajax=', $url) : $url;
});
foreach (['woocommerce_get_checkout_url', 'woocommerce_get_cart_url'] as $mauyi_url_filter) {
    add_filter($mauyi_url_filter, static function ($url) {
        if (!defined('MAUYI_MOUNTED')) return $url;
        return preg_replace('~/kassa/(afrekenen|winkelmand)/$~', '/kassa/$1', $url);
    }, 99);
}
unset($mauyi_url_filter);
