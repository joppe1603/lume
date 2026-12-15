<?php
/** Plugin Name: MAUYI Jelly Serum pilot */
defined('ABSPATH') || exit;

function mauyi_is_open() {
    return get_option('mauyi_sales_open') === 'yes' && wp_get_environment_type() === 'production'
        && get_option('mollie-payments-for-woocommerce_test_mode_enabled') === 'no'
        && str_starts_with((string)get_option('mollie-payments-for-woocommerce_live_api_key'), 'live_');
}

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

add_action('rest_api_init', function () {
    register_rest_route('mauyi/v1', '/availability', [
        'methods' => 'GET', 'permission_callback' => '__return_true',
        'callback' => function () { return ['sales' => mauyi_is_open(),'reminders'=>function_exists('mauyi_reminder_available') && mauyi_reminder_available()]; }
    ]);
    register_rest_route('mauyi/v1', '/interest', [
        'methods' => 'POST', 'permission_callback' => '__return_true',
        'callback' => function ($request) {
            global $wpdb;
            $input = $request->get_json_params();
            $email = strtolower(trim((string) ($input['email'] ?? '')));
            if (!is_email($email) || strlen($email) > 254 || ($input['consent'] ?? false) !== true) return new WP_Error('invalid', 'Vul een geldig e-mailadres in en geef toestemming voor het lanceringsbericht.', ['status' => 400]);
            // Count only new subscriptions. Limit transient keys by hourly bucket.
            $bucket = 'mauyi_interest_' . gmdate('YmdH');
            $count = (int) get_transient($bucket);
            if ($count >= 150) return new WP_Error('busy', 'Probeer het over een uur opnieuw.', ['status'=>429]);
            $source = $input['source'] ?? 'product';
            $pack = $input['pack'] ?? '';
            $extras = $input['extras'] ?? 'none';
            $placement = $input['placement'] ?? '';
            if (!mauyi_basket($pack === '' ? 'single' : $pack, $extras)) return new WP_Error('invalid', 'Controleer je productkeuze.', ['status'=>400]);
            if (!in_array($placement, ['product','serumtest','menu','home-balk','home-final','aankondiging','hub-balk','samen','gids','overig','routine','melk','dagcreme'], true)) $placement = '';

            $token = bin2hex(random_bytes(26));
            $table = $wpdb->prefix . 'mauyi_interest';
            $ok = $wpdb->query($wpdb->prepare("INSERT INTO $table (email, source, pack, extras, placement, created_at, cancel_hash) VALUES (%s,%s,%s,%s,%s,UTC_TIMESTAMP(),%s) ON DUPLICATE KEY UPDATE id=id", $email, mauyi_entry_source($source), $pack, $extras, $placement, hash('sha256', $token)));
            if ($ok === false) return new WP_Error('storage', 'Opslaan is niet gelukt. Probeer het later opnieuw.', ['status' => 503]);
            if ($ok === 1) set_transient($bucket, $count+1, 2*HOUR_IN_SECONDS);
            return ['ok' => true, 'token' => $token];
        }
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
    $screen = add_submenu_page('woocommerce', 'Jelly-interesse', 'Jelly-interesse', 'manage_woocommerce', 'mauyi-interest', 'mauyi_interest_report');
    if ($screen) {
        add_action('admin_enqueue_scripts', function ($hook) use ($screen) {
            if ($hook === $screen) mauyi_interest_assets();
        });
    }
});

// Keep all outgoing WooCommerce messages and merchant notifications inside the test environment.
add_filter('pre_wp_mail', function ($result) { return mauyi_is_open() ? $result : true; });
add_filter('woocommerce_available_payment_gateways', function ($gateways) {
    if (!mauyi_is_open()) {
        $test = get_option('mollie-payments-for-woocommerce_test_mode_enabled') === 'yes';
        foreach (array_keys($gateways) as $key) if (!$test || !str_starts_with($key, 'mollie_wc_gateway_')) unset($gateways[$key]);
    }
    return $gateways;
});
function mauyi_entry_source($source) {
    $allowed = [
        'product', 'homepage', 'routine', 'ingredients', 'faq', 'science', 'community', 'press',
        'philosophy', 'waarom-mauyi', 'alternatives', 'hyaluronzuur-serum-gids',
        'huidverzorging-routine-ochtend-avond', 'huidbarriere-herstellen', 'aankondiging',
        'bewaard', 'menu', 'serumtest', 'journal', 'hub', 'hub-tabel', 'hub-balk', 'product-balk',
        'home-hero', 'home-quiz', 'home-final', 'home-balk', 'home-duo', 'hub-prijs',
        'samen', 'gedeeld', 'gedeeld-duo', 'gedeeld-trio', 'gedeeld-routine', 'routinekaart', 'herhaal',
        'lancering', 'lancering-duo', 'lancering-trio', 'lancering-milk', 'lancering-cream', 'lancering-both',
        'home-trio', 'home-routine', 'reinigingsmelk', 'dagcreme', 'routine-set', 'ochtendroutine',
    ];
    if (!is_string($source) || strlen($source) > 60) return 'product';
    if (in_array($source, $allowed, true)) return $source;
    if (preg_match('/^(?:lancering-[ab]|mail-(?:keuze|mandje|herhaal))-(single|duo|trio)-(none|milk|cream|both)$/D', $source)) return $source;
    // Accept known guide and campaign names only, never raw URLs or free-form answer text.
    if (preg_match('/^(?:gids|vs|journal|meta|instagram|ig|tiktok|google|ads)-[a-z0-9]+(?:-[a-z0-9]+)*$/D', $source)) {
        return $source;
    }
    return 'product';
}
add_action('woocommerce_checkout_create_order', function ($order) {
    if (WC()->session) $order->update_meta_data('_mauyi_herkomst', WC()->session->get('mauyi_source', 'product'));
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
    echo '<div class="order_data_column" style="width:100%;margin-top:16px"><h4>MAUYI · Handmatige verzending</h4>';
    if (!mauyi_is_open() || $order->get_meta('_mauyi_testorder') === 'yes') {
        echo '<p>Testorder. Plaats hiervoor geen leveranciersorder.</p></div>';return;
    }
    echo '<p>Controleer de bijschrijving op de zakelijke rekening. Vergelijk het ontvangen bedrag met de definitieve leveranciersprijs inclusief verzending en eventuele btw. Geef de order daarna handmatig vrij bij Selfnamed. Bewaar de leveranciersreferentie als privénotitie en stuur de tracking als klantnotitie. Vraag het openstaande deel pas na levering op via de betaalinstructie van de WooCommerce-deelorder.</p></div>';
});

add_action('template_redirect', function () {
    if (!defined('MAUYI_MOUNTED')) return;
    remove_action('template_redirect','redirect_canonical');
    $path = rtrim((string)wp_parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH),'/');
    if ($path === '/kassa' && empty($_GET) && $_SERVER['REQUEST_METHOD'] === 'GET') {
        wp_safe_redirect(wc_get_cart_url());exit;
    }
    if ($path === '/kassa/start') {
        $choice = $_POST['plan'] ?? '';
        $pack = $_POST['pack'] ?? 'single';
        $extras = $_POST['extras'] ?? 'none';
        if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !in_array($choice,['deposit','full'],true) || !mauyi_basket($pack, $extras)) {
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
