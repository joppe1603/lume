<?php
/** Plugin Name: MAUYI fulfilmentwerkbank */
defined('ABSPATH') || exit;

function mauyi_jobs_table() {
    global $wpdb;
    return $wpdb->prefix . 'mauyi_fulfilment';
}

add_action('init', function () {
    if (get_option('mauyi_fulfilment_schema') === '1') return;
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    $table = mauyi_jobs_table();
    dbDelta("CREATE TABLE $table (
        order_id bigint unsigned NOT NULL,
        state varchar(20) NOT NULL DEFAULT 'waiting',
        rehearsal tinyint unsigned NOT NULL DEFAULT 0,
        received_cents bigint unsigned NOT NULL DEFAULT 0,
        cost_cents bigint unsigned NOT NULL DEFAULT 0,
        evidence varchar(120) NOT NULL DEFAULT '',
        supplier_ref varchar(120) DEFAULT NULL,
        tracking varchar(180) NOT NULL DEFAULT '',
        updated_at datetime NOT NULL,
        PRIMARY KEY  (order_id),
        UNIQUE KEY supplier_ref (supplier_ref)
    ) " . $wpdb->get_charset_collate() . ';');
    if ($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $wpdb->esc_like($table))) === $table) {
        update_option('mauyi_fulfilment_schema', '1', false);
    }
});

function mauyi_fulfilment_order($order_id) {
    $order = wc_get_order($order_id);
    if (!$order) return false;
    if ($order->get_parent_id()) $order = wc_get_order($order->get_parent_id());
    if (!$order || $order->get_type() !== 'shop_order' || $order->get_currency() !== 'EUR') return false;
    return mauyi_order_matches($order) ? $order : false;
}

function mauyi_order_matches($order) {
    $pack = $order->get_meta('_mauyi_pack') ?: 'single';
    $extras = $order->get_meta('_mauyi_extras') ?: 'none';
    $expected = mauyi_basket($pack,$extras);
    $lines = $order->get_items();
    if (!$expected || count($lines) !== count($expected)) return false;
    foreach ($lines as $item) {
        $product = $item->get_product();
        if (!mauyi_supplier_product($product)) return false;
        $sku = $product->get_sku();
        if (!isset($expected[$sku])) return false;
        $line = $expected[$sku];
        $gross = (float)$item->get_total() + (float)$item->get_total_tax();
        if ((float)$item->get_quantity() !== (float)$line['quantity']
            || (int)round(100*$gross) !== $line['quantity'] * $line['unit'] * 100) return false;
        unset($expected[$sku]);
    }
    return !$expected && (int)round(100*(float)$order->get_total()) === mauyi_basket_total($pack,$extras) * 100;
}

function mauyi_fulfilment_paid($order) {
    return $order->has_status(['processing', 'completed', 'partially-paid']) && (float)$order->get_total_refunded() === 0.0;
}

function mauyi_collected_cents($order) {
    $total = (int) round(100 * (float) $order->get_total());
    $parts = wc_get_orders(['type'=>'awcdp_payment', 'parent'=>$order->get_id(), 'status'=>'any', 'limit'=>-1]);
    if (!$parts) return $order->has_status('partially-paid') ? 0 : $total;
    $paid = 0;
    foreach ($parts as $part) {
        if ((int) $part->get_parent_id() !== (int) $order->get_id()) continue;
        if (!$part->has_status(['processing', 'completed'])) continue;
        $amount = (int) round(100 * ((float) $part->get_total() - (float) $part->get_total_refunded()));
        $paid += max(0, $amount);
    }
    return min($total, $paid);
}

function mauyi_verified_coverage($row, $collected) {
    $cost = (int) $row->cost_cents;
    $net = (int) $row->received_cents;
    return $cost > 0 && $net >= $cost && $net <= $collected && trim((string) $row->evidence) !== '';
}

function mauyi_assessment_matches($row, $data) {
    return mauyi_money_cents($data['received'] ?? '') === (int) $row->received_cents
        && mauyi_money_cents($data['cost'] ?? '') === (int) $row->cost_cents
        && sanitize_text_field($data['evidence'] ?? '') === (string) $row->evidence;
}

function mauyi_fulfilment_capture($order_id, $rehearsal = false) {
    $order = mauyi_fulfilment_order($order_id);
    if (!$order || !mauyi_fulfilment_paid($order)) return false;
    $test = $order->get_meta('_mauyi_testorder') === 'yes';
    if ($test !== $rehearsal || (!$test && !mauyi_is_open())) return false;
    global $wpdb;
    $table = mauyi_jobs_table();
    return $wpdb->query($wpdb->prepare("INSERT INTO $table (order_id,rehearsal,updated_at)
        VALUES (%d,%d,UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE order_id=order_id", $order->get_id(), (int)$rehearsal)) !== false;
}

add_action('woocommerce_order_status_changed', function ($order_id) {
    mauyi_fulfilment_capture($order_id);
});
add_action('woocommerce_payment_complete', function ($order_id) {
    mauyi_fulfilment_capture($order_id);
});

// A missed webhook or delayed child payment is picked up by the next reconciliation.
add_action('action_scheduler_init', function () {
    if (!as_has_scheduled_action('mauyi_reconcile_fulfilment', [], 'mauyi')) {
        as_schedule_recurring_action(time() + 120, HOUR_IN_SECONDS, 'mauyi_reconcile_fulfilment', [], 'mauyi', true);
    }
});
add_action('mauyi_reconcile_fulfilment', function () {
    if (!mauyi_is_open()) return;
    $page = 1;
    do {
        $orders = wc_get_orders(['type'=>'shop_order', 'status'=>['processing','partially-paid','completed'],
            'limit'=>100, 'page'=>$page++, 'return'=>'ids', 'orderby'=>'ID', 'order'=>'ASC', 'paginate'=>true]);
        foreach ($orders->orders as $id) mauyi_fulfilment_capture($id);
    } while ($page <= $orders->max_num_pages);
    global $wpdb;
    $table = mauyi_jobs_table();
    if (get_option('mauyi_selfnamed_dispatch_enabled') === 'yes') {
        $reserved = $wpdb->get_col("SELECT order_id FROM $table WHERE state='reserved' AND rehearsal=0");
        foreach ($reserved as $id) {
            as_enqueue_async_action('mauyi_dispatch_reserved', ['order_id'=>(int)$id], 'mauyi', true);
        }
    }
});

function mauyi_money_cents($input) {
    if (!is_string($input) || !preg_match('/^\d{1,5}(?:[.,]\d{1,2})?$/D', $input)) return 0;
    $parts = explode('.', str_replace(',', '.', $input));
    return (int)$parts[0]*100 + (int)str_pad($parts[1] ?? '', 2, '0');
}

function mauyi_job_transition($id, $action, array $data) {
    global $wpdb;
    $table = mauyi_jobs_table();
    $row = $wpdb->get_row($wpdb->prepare("SELECT * FROM $table WHERE order_id=%d", $id));
    $order = mauyi_fulfilment_order($id);
    if (!$row || !$order || $order->get_id() !== $id || !mauyi_fulfilment_paid($order)) {
        return new WP_Error('order', 'Controleer de hoofdorder, betaalstatus en eventuele terugbetaling.');
    }
    $test = $order->get_meta('_mauyi_testorder') === 'yes';
    if ($test !== (bool)$row->rehearsal || (!$test && !mauyi_is_open())) {
        return new WP_Error('mode', 'Deze order is niet beschikbaar in deze winkelmodus.');
    }
    if (!$test && in_array($action,['assess','reserve'],true) && function_exists('ma_auto_mode') && ma_auto_mode()) {
        return new WP_Error('automatic','Deze order gebruikt automatische controle. Er is geen handmatige vrijgave.');
    }
    if (!$test && in_array($action,['reserve','delivered'],true) && function_exists('ma_has_withdrawal') && ma_has_withdrawal($id)) {
        return new WP_Error('withdrawn','Deze bestelling heeft een herroepingsmelding. Controleer de afhandeling.');
    }
    $changes = [];
    switch ($action) {
        case 'assess':
            $previous = ['waiting', 'held', 'ready'];
            $received = mauyi_money_cents($data['received'] ?? '');
            $cost = mauyi_money_cents($data['cost'] ?? '');
            $evidence = sanitize_text_field($data['evidence'] ?? '');
            if (!$received || !$cost || !$evidence || strlen($evidence)>120 || $received > mauyi_collected_cents($order)) {
                return new WP_Error('amount', 'Vul de werkelijke nettobijschrijving, het volledige leverancierstotaal en de uitbetalingsreferentie in.');
            }
            $changes = ['state'=>$received >= $cost ? 'ready' : 'held', 'received_cents'=>$received, 'cost_cents'=>$cost, 'evidence'=>$evidence];
            break;
        case 'reserve':
            $previous = ['ready'];
            if (!mauyi_verified_coverage($row, mauyi_collected_cents($order))) {
                return new WP_Error('funds', 'De betaling dekt de bestelling niet meer. Controleer de nettobijschrijving en eventuele terugbetalingen.');
            }
            if (!mauyi_assessment_matches($row, $data)) {
                return new WP_Error('assessment', 'De bedragen of referentie zijn gewijzigd. Controleer de dekking opnieuw.');
            }
            $changes = ['state'=>'reserved'];
            break;
        case 'reference':
            $previous = ['reserved','attempted'];
            if (!$test && function_exists('ma_auto_mode') && ma_auto_mode()
                && ($row->state !== 'attempted' || !$order->get_meta('_selfnamed_order_id')
                    || (string)$order->get_meta('_selfnamed_order_id') !== (string)($data['reference']??''))) {
                return new WP_Error('automatic','Vergelijk eerst de order in Selfnamed met de gekoppelde leveranciersreferentie.');
            }
            $ref = sanitize_text_field($data['reference'] ?? '');
            if (!$ref || strlen($ref)>120) return new WP_Error('reference','Vul de unieke leveranciersreferentie in.');
            $changes = ['state'=>'ordered','supplier_ref'=> $test ? 'TEST-' . substr($ref,0,110) : $ref];
            break;
        case 'shipped':
            $previous = ['ordered'];
            $tracking = sanitize_text_field($data['tracking'] ?? '');
            if (!$tracking || strlen($tracking)>180) return new WP_Error('tracking','Vul de vervoerder en verzendcode in.');
            $changes = ['state'=>'shipped','tracking'=>$tracking];
            break;
        case 'delivered':
            $previous = ['shipped'];
            $changes = ['state'=>'delivered'];
            break;
        default: return new WP_Error('action', 'Onbekende actie.');
    }

    if (!in_array($row->state, $previous, true)) return new WP_Error('state','Deze stap is al verwerkt of nog niet beschikbaar.');
    // Check the previous state and amounts in the same update. A simultaneous click cannot reserve twice.
    $changes['updated_at'] = current_time('mysql', true);
    $saved = $wpdb->update($table, $changes, ['order_id'=>$id,'state'=>$row->state,'cost_cents'=>$row->cost_cents,'received_cents'=>$row->received_cents,'evidence'=>$row->evidence]);
    if ($saved !== 1) return new WP_Error('conflict','De order is gewijzigd of de leveranciersreferentie is al in gebruik. Vernieuw het overzicht.');
    if ($action === 'reserve' && ($test || get_option('mauyi_selfnamed_dispatch_enabled') === 'yes')) {
        as_enqueue_async_action('mauyi_dispatch_reserved', ['order_id'=>$id], 'mauyi', true);
    }
    if ($action === 'shipped' && !$test) {
        $order->add_order_note('Je bestelling is verzonden. Je verzendgegevens: ' . $changes['tracking'], true);
    } elseif ($action === 'delivered' && !$test) {
        $children = wc_get_orders(['type'=>'awcdp_payment','parent'=>$id,'limit'=>-1]);
        foreach ($children as $child) {
            if ($child->needs_payment() && $child->get_total() > 0) {
                $order->add_order_note('Je bestelling is geleverd. Je openstaande restbetaling bedraagt €' . number_format((float)$child->get_total(),2,',','.') . '. Je kunt deze voldoen via ' . $child->get_checkout_payment_url(), true);
                break;
            }
        }
        $order->add_order_note('De levering is bevestigd in de MAUYI-werkbank.');
        do_action('mauyi_delivery_confirmed',$order);
    } elseif (!$test) {
        $order->add_order_note('MAUYI fulfilment: ' . mauyi_job_labels()[$changes['state']]);
    }
    return $changes['state'];
}

function mauyi_job_labels() {
    return ['waiting'=>'Wacht op bijschrijving','held'=>'Onvoldoende dekking','ready'=>'Gedekt',
        'reserved'=>'Vrijgave gereserveerd','attempted'=>'Controle bij leverancier','ordered'=>'Bij leverancier','shipped'=>'Verzonden','delivered'=>'Geleverd'];
}

add_action('admin_post_mauyi_fulfilment', function () {
    if (!current_user_can('manage_woocommerce')) wp_die('Geen toegang.', '', ['response'=>403]);
    $id = isset($_POST['order_id']) && is_string($_POST['order_id']) ? absint($_POST['order_id']) : 0;
    check_admin_referer('mauyi_fulfilment_' . $id, 'mauyi_token_' . $id);
    $data = [];
    foreach (['step', 'received', 'cost', 'evidence', 'reference', 'tracking'] as $field) {
        if (isset($_POST[$field]) && is_string($_POST[$field])) {
            $data[$field] = wp_unslash($_POST[$field]);
        }
    }
    $result = mauyi_job_transition($id, sanitize_key($data['step'] ?? ''), $data);
    if (is_wp_error($result)) wp_die(esc_html($result->get_error_message()), '', ['response'=>409,'back_link'=>true]);
    $order = wc_get_order($id);
    $view = $order && $order->get_meta('_mauyi_testorder') === 'yes' ? 'proef' : ($result === 'delivered' ? 'geleverd' : 'open');
    wp_safe_redirect(mauyi_order_desk_link($view) . '#ma-order-' . $id);
    exit;
});

add_action('admin_menu', function () {
    $screen = add_submenu_page('woocommerce', 'Orderverwerking', 'Orderverwerking', 'manage_woocommerce', 'mauyi-fulfilment', 'mauyi_order_desk_page');
    if ($screen) {
        add_action('admin_enqueue_scripts', static function ($hook) use ($screen) {
            if ($hook === $screen) mauyi_order_desk_assets();
        });
    }
});

// The supplier plugin also exposes a separate manual sync button. Allow an order POST
// only from this worker, for a single verified parent order.
add_filter('pre_http_request', function ($pre, $args, $url) {
    $base = (string)get_option('selfnamed_api_url', '');
    $endpoint = rtrim($base ?: 'https://ds-api.selfnamed.com', '/') . '/orders';
    if (strtoupper($args['method'] ?? 'GET') !== 'POST' || strtok($url, '?') !== $endpoint) return $pre;
    $order_id = absint($args['body']['invoice']['orderNr'] ?? 0);
    $active = $GLOBALS['mauyi_supplier_order_in_flight'] ?? 0;
    if (!$active || $active !== $order_id || !mauyi_is_open() || get_option('mauyi_selfnamed_dispatch_enabled') !== 'yes') {
        return new WP_Error('mauyi_supplier_hold','Productie wacht op vrijgave vanuit MAUYI Orderverwerking.');
    }
    unset($GLOBALS['mauyi_supplier_order_in_flight']);
    $check_order=wc_get_order($order_id);
    if(!$check_order || !function_exists('ma_supplier_payload_check') ||
        !ma_supplier_payload_check($args['body']??null,$check_order,$GLOBALS['ma_supply_verified']??false)){
        return new WP_Error('ma_changed','Bestelling, levergegevens of dekking vereisen controle.');
    }
    return $pre;
}, 0, 3);

add_action('mauyi_dispatch_reserved', 'mauyi_dispatch_reserved');
function mauyi_dispatch_reserved($order_id) {
    global $wpdb;
    $id = absint($order_id);
    $table = mauyi_jobs_table();
    $row = $wpdb->get_row($wpdb->prepare("SELECT * FROM $table WHERE order_id=%d", $id));
    $order = mauyi_fulfilment_order($id);
    if (!$row || $row->state !== 'reserved' || !$order || $order->get_id() !== $id || !mauyi_fulfilment_paid($order)) return;
    if (!mauyi_verified_coverage($row, mauyi_collected_cents($order))) return;
    $test = $order->get_meta('_mauyi_testorder') === 'yes';
    if ($test !== (bool)$row->rehearsal) return;
    if (!$test) {
        if (!mauyi_is_open() || get_option('mauyi_selfnamed_dispatch_enabled') !== 'yes') return;
        if (!class_exists('Selfnamed\Model\Orders_Sync') || !(new Selfnamed\Model\Setup())->is_ready()) return;
        if (!mauyi_order_matches($order)) return;
        if (!$order->get_shipping_address_1() && get_option('woocommerce_ship_to_destination') === 'billing_only') {
            $order->set_address($order->get_address('billing'), 'shipping');
            $order->save();
        }
        if ($order->get_shipping_country() !== 'NL' || !$order->get_shipping_address_1() || !$order->get_shipping_postcode()) return;
    }

    $proof=false;
    if(!$test){
        if ($order->get_meta('_selfnamed_order_id') || !function_exists('ma_auto_recheck') ||
            !function_exists('ma_has_withdrawal') || ma_has_withdrawal($id))return;
        $proof=ma_auto_recheck($order,$row);
        if(!$proof)return;
    }
    $claimed = $wpdb->update($table, ['state'=>'attempted','updated_at'=>current_time('mysql',true)], [
        'order_id'=>$id, 'state'=>'reserved', 'received_cents'=>$row->received_cents,
        'cost_cents'=>$row->cost_cents, 'evidence'=>$row->evidence,
    ]);
    if ($claimed !== 1) return;
    if ($test) {
        mauyi_job_transition($id, 'reference', ['reference'=>'SIM-'.$id]);
        return;
    }

    // Some deposits leave the parent 'partially-paid'. Scope the vendor query to the
    // approved parent without changing either WooCommerce payment status or its balance.
    $scope = static function ($args) use ($id) {
        if (($args['post__in'] ?? []) === [$id]) {
            $args['include'] = [$id];
            $args['type'] = 'shop_order';
            $args['status'] = ['wc-processing','wc-partially-paid','wc-completed'];
        }
        return $args;
    };
    add_filter('woocommerce_order_query_args', $scope);
    $GLOBALS['ma_supply_verified']=$proof;
    $GLOBALS['mauyi_supplier_order_in_flight'] = $id;
    try {
        (new Selfnamed\Model\Orders_Sync())->sync([$id]);
    } catch (Throwable $problem) {
        // A timeout may happen after a supplier accepted the request. Never retry this POST.
        if (function_exists('ma_auto_issue')) ma_auto_issue($order,'uncertain');
    } finally {
        unset($GLOBALS['mauyi_supplier_order_in_flight'],$GLOBALS['ma_supply_verified']);
        remove_filter('woocommerce_order_query_args', $scope);
    }
    $fresh = wc_get_order($id);
    $ref = $fresh ? $fresh->get_meta('_selfnamed_order_id') : '';
    if ($ref && !in_array($fresh->get_meta('_selfnamed_order_status'), ['CANCELLED','ERROR','FAILED'], true)) {
        $done=mauyi_job_transition($id, 'reference', ['reference'=>(string)$ref]);
        if(is_wp_error($done)&&function_exists('ma_auto_issue'))ma_auto_issue($fresh,'uncertain');
        elseif(function_exists('ma_auto_clean'))ma_auto_clean($fresh);
    } elseif (function_exists('ma_auto_issue'))ma_auto_issue($order,'uncertain');
    // A timeout can follow a successful supplier submission. Keep 'attempted' for
    // reconciliation; a retry must never create a second production order.
}

add_action('woocommerce_after_order_object_save', function ($order) {
    if ($order->get_type() !== 'shop_order' || !$order->get_meta('_selfnamed_order_id')) return;
    if ($order->get_meta('_selfnamed_order_status') !== 'SHIPPED') return;
    $tracking = $order->get_meta('selfnamed_order_tracking_numbers');
    if (!is_string($tracking) || !$tracking) return;
    global $wpdb;
    $table = mauyi_jobs_table();
    $ref = $wpdb->get_var($wpdb->prepare("SELECT supplier_ref FROM $table WHERE order_id=%d AND state='ordered' AND rehearsal=0", $order->get_id()));
    if ((string)$ref !== (string)$order->get_meta('_selfnamed_order_id')) return;
    mauyi_job_transition($order->get_id(), 'shipped', ['tracking'=>$tracking]);
});
