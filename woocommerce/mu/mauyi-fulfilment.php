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
    $items = $order->get_items();
    if (count($items) !== 1) return false;
    $item = reset($items);
    $product = $item->get_product();
    return ($product && $product->get_sku() === 'MAU-JELLY-30' && (int)$item->get_quantity() === 1) ? $order : false;
}

function mauyi_fulfilment_paid($order) {
    return $order->has_status(['processing', 'completed', 'partially-paid']) && (float)$order->get_total_refunded() === 0.0;
}

function mauyi_collected_cents($order) {
    if (!$order->has_status('partially-paid')) return (int)round(100*(float)$order->get_total());
    $paid = 0;
    $parts = wc_get_orders(['type'=>'awcdp_payment', 'parent'=>$order->get_id(), 'status'=>['processing','completed'], 'limit'=>-1]);
    foreach ($parts as $part) {
        $paid += (int)round(100*((float)$part->get_total() - (float)$part->get_total_refunded()));
    }
    return $paid;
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
            if ((int)$row->cost_cents <= 0 || (int)$row->cost_cents > (int)$row->received_cents) return new WP_Error('funds','Onvoldoende dekking.');
            $changes = ['state'=>'reserved'];
            break;
        case 'reference':
            $previous = ['reserved','attempted'];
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
    $saved = $wpdb->update($table, $changes, ['order_id'=>$id,'state'=>$row->state,'cost_cents'=>$row->cost_cents,'received_cents'=>$row->received_cents]);
    if ($saved !== 1) return new WP_Error('conflict','De order is gewijzigd of de leveranciersreferentie is al in gebruik. Vernieuw het overzicht.');
    if ($action === 'reserve' && ($test || get_option('mauyi_selfnamed_dispatch_enabled') === 'yes')) {
        as_enqueue_async_action('mauyi_dispatch_reserved', ['order_id'=>$id], 'mauyi', true);
    }
    if ($action === 'shipped' && !$test) {
        $order->add_order_note('Je MAUYI Jelly Serum is verzonden. Je verzendgegevens: ' . $changes['tracking'], true);
    } elseif ($action === 'delivered' && !$test) {
        $children = wc_get_orders(['type'=>'awcdp_payment','parent'=>$id,'limit'=>-1]);
        foreach ($children as $child) {
            if ($child->needs_payment() && $child->get_total() > 0) {
                $order->add_order_note('Je Jelly Serum is geleverd. Je openstaande restbetaling bedraagt €' . number_format((float)$child->get_total(),2,',','.') . '. Je kunt deze voldoen via ' . $child->get_checkout_payment_url(), true);
                break;
            }
        }
        $order->add_order_note('De levering is bevestigd in de MAUYI-werkbank.');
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
    check_admin_referer('mauyi_fulfilment_' . $id);
    $data = [];
    foreach (['step', 'received', 'cost', 'evidence', 'reference', 'tracking'] as $field) {
        if (isset($_POST[$field]) && is_string($_POST[$field])) {
            $data[$field] = wp_unslash($_POST[$field]);
        }
    }
    $result = mauyi_job_transition($id, sanitize_key($data['step'] ?? ''), $data);
    if (is_wp_error($result)) wp_die(esc_html($result->get_error_message()), '', ['response'=>409,'back_link'=>true]);
    wp_safe_redirect(admin_url('admin.php?page=mauyi-fulfilment'));
    exit;
});

add_action('admin_menu', function () {
    add_submenu_page('woocommerce','Orderverwerking','Orderverwerking','manage_woocommerce','mauyi-fulfilment','mauyi_fulfilment_page');
});

function mauyi_fulfilment_page() {
    global $wpdb;
    $table = mauyi_jobs_table();
    $page = max(1,absint($_GET['paged'] ?? 1));
    $rows = $wpdb->get_results($wpdb->prepare("SELECT * FROM $table ORDER BY updated_at DESC,order_id DESC LIMIT 25 OFFSET %d",($page-1)*25));
    echo '<div class="wrap"><h1>MAUYI · Orderverwerking</h1><p>De werkbank volgt één flacon per hoofdorder. Controleer de nettobijschrijving en de Nederlandse leveranciersprijs inclusief verzending en btw. Een reservering verstuurt nog geen bestelling.</p>';
    $ready = class_exists('Selfnamed\Model\Setup') && (new Selfnamed\Model\Setup())->is_ready();
    echo '<p><strong>Selfnamed</strong> '.($ready ? 'Winkel gekoppeld' : 'Winkel nog niet gekoppeld').' · <strong>Automatisch versturen</strong> '.(mauyi_is_open() && get_option('mauyi_selfnamed_dispatch_enabled') === 'yes' && $ready ? 'ingeschakeld' : 'uit').'</p>';
    if (!$rows) echo '<p>Er staan nog geen orders klaar voor verwerking.</p>';
    foreach ($rows as $row) {
        $order = wc_get_order($row->order_id);
        if (!$order) continue;
        $id = (int)$row->order_id;
        echo '<section class="card" style="max-width:760px"><h2><a href="'.esc_url($order->get_edit_order_url()).'">Order '.esc_html($id).'</a> · '.esc_html(mauyi_job_labels()[$row->state]).'</h2>';
        if ($row->rehearsal) echo '<p><strong>Proeforder · simulatie zonder verzending of incasso</strong></p>';
        echo '<p>Bijgeschreven €'.esc_html(number_format($row->received_cents/100,2,',','.')).' · leverancier €'.esc_html(number_format($row->cost_cents/100,2,',','.')).'</p>';
        if ($row->supplier_ref) echo '<p>Leveranciersreferentie: '.esc_html($row->supplier_ref).'</p>';
        if ($row->tracking) echo '<p>Verzendgegevens: '.esc_html($row->tracking).'</p>';
        if (!mauyi_fulfilment_paid($order)) {echo '<p>Verwerking geblokkeerd door betaalstatus of terugbetaling.</p></section>';continue;}
        echo '<form method="post" action="'.esc_url(admin_url('admin-post.php')).'">';
        wp_nonce_field('mauyi_fulfilment_'.$id);
        echo '<input type="hidden" name="action" value="mauyi_fulfilment"><input type="hidden" name="order_id" value="'.esc_attr($id).'">';
        if (in_array($row->state,['waiting','held','ready'],true)) {
            foreach (['received'=>'Nettobijschrijving (€)','cost'=>'Leverancierstotaal (€)','evidence'=>'Uitbetalingsreferentie'] as $name=>$label) {
                echo '<p><label>'.esc_html($label).' <input name="'.esc_attr($name).'" maxlength="120"></label></p>';
            }
            echo '<button name="step" value="assess" class="button">Controleer dekking</button> ';
            if ($row->state==='ready') echo '<button name="step" value="reserve" class="button button-primary">Reserveer voor één leveranciersorder</button>';
        } elseif (in_array($row->state,['reserved','attempted'],true)) {
            echo '<p>Controleer bij een onderbreking eerst of Selfnamed deze order al ontvangen heeft.</p><label>Leveranciersreferentie <input name="reference" maxlength="120" required></label> <button class="button" name="step" value="reference">Leg bestelling vast</button>';
        } elseif ($row->state==='ordered') {
            echo '<label>Vervoerder en verzendcode <input name="tracking" maxlength="180" required></label> <button class="button" name="step" value="shipped">Verzending registreren</button>';
        } elseif ($row->state==='shipped') {
            echo '<button class="button" name="step" value="delivered">Bevestig daadwerkelijke levering</button>';
        } elseif ($row->state==='delivered') {
            echo '<p>Controleer de openstaande deelbetaling in de hoofdorder.</p>';
        }
        echo '</form></section>';
    }
    echo wp_kses_post(paginate_links(['base'=>add_query_arg('paged','%#%'),'format'=>'','current'=>$page,'total'=>(int)ceil($wpdb->get_var("SELECT COUNT(*) FROM $table")/25)]));
    echo '</div>';
}

// The supplier plugin also exposes a separate manual sync button. Allow an order POST
// only from this worker, for the one order whose available cash an operator verified.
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
    if ((int)$row->cost_cents <= 0 || (int)$row->received_cents < (int)$row->cost_cents) return;
    $test = $order->get_meta('_mauyi_testorder') === 'yes';
    if ($test !== (bool)$row->rehearsal) return;
    if (!$test) {
        if (!mauyi_is_open() || get_option('mauyi_selfnamed_dispatch_enabled') !== 'yes') return;
        if (!class_exists('Selfnamed\Model\Orders_Sync') || !(new Selfnamed\Model\Setup())->is_ready()) return;
        $items = $order->get_items();
        $item = reset($items);
        if (!$item->get_product()->get_meta('_selfnamed_product_id')) return;
        if (!$order->get_shipping_address_1() && get_option('woocommerce_ship_to_destination') === 'billing_only') {
            $order->set_address($order->get_address('billing'), 'shipping');
            $order->save();
        }
        if ($order->get_shipping_country() !== 'NL' || !$order->get_shipping_address_1() || !$order->get_shipping_postcode()) return;
    }

    $claimed = $wpdb->update($table, ['state'=>'attempted','updated_at'=>current_time('mysql',true)], ['order_id'=>$id,'state'=>'reserved']);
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
    $GLOBALS['mauyi_supplier_order_in_flight'] = $id;
    try {
        (new Selfnamed\Model\Orders_Sync())->sync([$id]);
    } finally {
        unset($GLOBALS['mauyi_supplier_order_in_flight']);
        remove_filter('woocommerce_order_query_args', $scope);
    }
    $fresh = wc_get_order($id);
    $ref = $fresh ? $fresh->get_meta('_selfnamed_order_id') : '';
    if ($ref && $fresh->get_meta('_selfnamed_order_status') !== 'CANCELLED') {
        mauyi_job_transition($id, 'reference', ['reference'=>(string)$ref]);
    }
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
