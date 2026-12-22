<?php
/** Plugin Name: MAUYI statistieken per verkooproute */
defined('ABSPATH') || exit;

function mauyi_flow_channels() {
    return [
        'instagram'=>'Instagram', 'tiktok'=>'TikTok', 'meta'=>'Meta Ads', 'google'=>'Google-campagne',
        'ref-google'=>'Via Google', 'ref-bing'=>'Via Bing', 'ref-ddg'=>'Via DuckDuckGo',
        'ref-chatgpt'=>'Via ChatGPT', 'ref-perplex'=>'Via Perplexity', 'ref-gemini'=>'Via Gemini',
        'ref-claude'=>'Via Claude', 'ref-copilot'=>'Via Copilot',
        'ads'=>'Overige advertenties', 'shared'=>'Gedeelde link', 'launch'=>'Oud mailkanaal',
        'launch-a'=>'Archief · A', 'launch-b'=>'Archief · B',
        'saved'=>'Bewaard op apparaat','mail-keuze'=>'Bewaarde keuze','mail-mandje'=>'Winkelmandmail','mail-herhaal'=>'Herhaalmail',
        'guide'=>'Gids of Journal', 'quiz'=>'Serumtest', 'store'=>'Winkel en overig',
    ];
}

function mauyi_flow_stages() {
    return [
        'visit'=>'Bezoek', 'quiz'=>'Test afgerond', 'routine'=>'Routinekaart opgevraagd',
        'product'=>'Product bekeken', 'duo'=>'Duo bekeken', 'trio'=>'Trio bekeken',
        'milk'=>'Met melk', 'cream'=>'Met crème', 'both'=>'Beide erbij', 'share'=>'Deellink gebruikt',
        'label'=>'Etiket gecheckt','save'=>'Keuze lokaal bewaard','form'=>'Aanmelding bevestigd', 'cart'=>'Toegevoegd aan winkelmand', 'checkout'=>'Door naar kassa',
    ];
}

add_action('init', static function () {
    if (!is_blog_installed() || get_option('mauyi_flow_version') === '1') return;
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    $table = $wpdb->prefix . 'mauyi_flow';
    dbDelta("CREATE TABLE $table (
        local_day date NOT NULL,
        channel varchar(12) NOT NULL,
        stage varchar(12) NOT NULL,
        hits bigint unsigned NOT NULL DEFAULT 0,
        PRIMARY KEY  (local_day,channel,stage)
    ) " . $wpdb->get_charset_collate() . ';');
    if ($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $wpdb->esc_like($table))) === $table) {
        update_option('mauyi_flow_version', '1', false);
    }
});

// One aggregate per calendar day, channel and action. Never store a visitor ID,
// address, search, skin profile, referral URL or arbitrary event name here.
function mauyi_flow_record($request) {
    global $wpdb;
    $body = $request->get_json_params();
    $channel = $body['channel'] ?? '';
    $steps = $body['stage'] ?? '';
    if (is_string($steps)) $steps = [$steps];
    $invalid = new WP_Error('invalid', 'Ongeldige telling.', ['status'=>400]);
    if (!is_array($body) || count($body) !== 3 || ($body['analytics'] ?? null) !== true
        || !is_string($channel) || !isset(mauyi_flow_channels()[$channel])
        || !is_array($steps) || !$steps || count($steps) > 3 || !array_is_list($steps)) return $invalid;
    $table = $wpdb->prefix . 'mauyi_flow';
    $day = wp_date('Y-m-d', null, new DateTimeZone('Europe/Amsterdam'));
    $rows = [];
    foreach ($steps as $stage) {
        if (!is_string($stage) || !isset(mauyi_flow_stages()[$stage]) || isset($rows[$stage])
            || ($stage === 'checkout' && !mauyi_is_open())) return $invalid;
        $rows[$stage] = $wpdb->prepare('(%s,%s,%s,1)', $day, $channel, $stage);
    }
    $ok = $wpdb->query("INSERT INTO $table (local_day,channel,stage,hits) VALUES " . implode(',', $rows)
        . " ON DUPLICATE KEY UPDATE hits=LEAST(hits+1, 1000000)");
    return $ok === false ? new WP_Error('storage','Geen telling.', ['status'=>503]) : ['ok'=>true];
}
add_action('rest_api_init', static function () {
    register_rest_route('mauyi/v1', '/flow', [
        'methods'=>'POST', 'permission_callback'=>'__return_true', 'callback'=>'mauyi_flow_record',
    ]);
});

function mauyi_flow_report($range) {
    global $wpdb;
    $table = $wpdb->prefix . 'mauyi_flow';
    $where = '';
    if ($range) {
        $from = (new DateTimeImmutable('today', new DateTimeZone('Europe/Amsterdam')))->modify('-'.($range-1).' days');
        $where = $wpdb->prepare(' WHERE local_day >= %s', $from->format('Y-m-d'));
    }
    $data = $wpdb->get_results("SELECT channel, stage, SUM(hits) AS amount FROM $table$where GROUP BY channel,stage");
    $totals = [];
    $channels = mauyi_flow_channels();
    $stages = mauyi_flow_stages();
    foreach ((array)$data as $row) {
        if (!isset($channels[$row->channel], $stages[$row->stage])) continue;
        $totals[$row->channel][$row->stage] = (int)$row->amount;
    }
    ?>
    <section class="ma-flow" aria-labelledby="ma-flow-title">
        <h2 id="ma-flow-title">Van bezoek naar kassa</h2>
        <p>Alleen met toestemming. Direct afrekenen kan de winkelmand overslaan. Elke stap telt eenmaal per tabblad per dag. Vergelijk kassaklikken met betaalde klantorders zonder tests. Een verschil is geen exact aantal afhakers.</p>
        <?php if ($wpdb->last_error) : ?>
            <p>De tellingen konden niet worden geladen.</p>
        <?php elseif (!$totals) : ?>
            <p>Hier verschijnen per kanaal de stappen die bezoekers met toestemming zetten, zoals een product bekijken en doorklikken naar de kassa.</p>
        <?php else : ?>
            <div class="ma-report-scroll" tabindex="0" role="region" aria-label="Acties per kanaal">
                <table class="widefat striped">
                    <thead><tr><th scope="col">Kanaal</th><?php foreach ($stages as $name) : ?><th scope="col"><?php echo esc_html($name); ?></th><?php endforeach; ?></tr></thead>
                    <tbody>
                    <?php foreach ($channels as $channel=>$name) : if (!isset($totals[$channel])) continue; ?>
                        <tr><th scope="row"><?php echo esc_html($name); ?></th>
                            <?php foreach ($stages as $stage=>$_) : ?><td><?php echo esc_html(number_format_i18n($totals[$channel][$stage] ?? 0)); ?></td><?php endforeach; ?>
                        </tr>
                    <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        <?php endif; ?>
        <p>‘Via’ betekent dat de browser een verwijzende dienst herkende. Google kan bijvoorbeeld zoeken, Shopping of een advertentie zijn. Een bekende campagnelink krijgt voorrang. Zonder herkenbare bron kan het bezoek onder de gids of winkel vallen.</p>
    </section>
    <?php
}

// Use WooCommerce's order API, including stores with HPOS. Neither a test
// payment nor a waitlist entry contributes to the order figures.
function mauyi_pack_results($orders) {
    $result = ['single'=>0, 'duo'=>0, 'trio'=>0, 'upgrade'=>0, 'downgrade'=>0,
        'keuze_orders'=>0,'keuze_paid'=>0,'keuze_full'=>0,'mandje_orders'=>0,'mandje_paid'=>0,'mandje_full'=>0,
        'herhaal_orders'=>0,'herhaal_paid'=>0,'herhaal_full'=>0,'bewaard_orders'=>0,'bewaard_paid'=>0,'bewaard_full'=>0,
        'a_orders'=>0,'a_paid'=>0,'a_full'=>0,'b_orders'=>0,'b_paid'=>0,'b_full'=>0,
        'milk'=>0, 'cream'=>0, 'both'=>0, 'added'=>0, 'dropped'=>0, 'delta'=>0, 'value'=>0, 'paid'=>0];
    foreach ($orders as $order) {
        if ($order->get_parent_id() || $order->get_meta('_mauyi_testorder') === 'yes' || !mauyi_fulfilment_paid($order)) continue;
        $pack = $order->get_meta('_mauyi_pack');
        $first = $order->get_meta('_mauyi_first_pack');
        $extras = $order->get_meta('_mauyi_extras') ?: 'none';
        $before = $order->get_meta('_mauyi_first_extras') ?: 'none';
        if (!mauyi_basket($pack,$extras) || !mauyi_fulfilment_order($order->get_id())) continue;
        $paid = mauyi_collected_cents($order);
        if ($paid < 1) continue;
        $result[$pack]++;
        $tag = (string) $order->get_meta('_mauyi_herkomst');
        $group = '';
        if ($tag==='bewaard') $group = 'bewaard';
        elseif (preg_match('/^(?:lancering-([ab])|mail-(keuze|mandje|herhaal))-(single|duo|trio)-(none|milk|cream|both)$/D',$tag,$match)) $group=$match[1] ?: $match[2];
        if ($group) {
            $result[$group.'_orders']++;
            $result[$group.'_paid'] += $paid;
            if ($paid >= (int)round(100*(float)$order->get_total())) $result[$group.'_full']++;
        }
        if ($extras !== 'none') $result[$extras]++;
        if (mauyi_basket($first,$before)) {
            $change = MAUYI_JELLY_PACKS[$pack]['quantity'] - MAUYI_JELLY_PACKS[$first]['quantity'];
            if ($change > 0) $result['upgrade']++;
            if ($change < 0) $result['downgrade']++;
            if (array_diff_key(MAUYI_ADDONS[$extras],MAUYI_ADDONS[$before])) $result['added']++;
            if (array_diff_key(MAUYI_ADDONS[$before],MAUYI_ADDONS[$extras])) $result['dropped']++;
            $result['delta'] += 100 * (mauyi_basket_total($pack,$extras) - mauyi_basket_total($first,$before));
        }
        $result['value'] += (int)round(100*(float)$order->get_total());
        $result['paid'] += $paid;
    }
    return $result;
}

function mauyi_pack_dashboard($range) {
    if (!function_exists('wc_get_orders') || !function_exists('mauyi_fulfilment_order')) return;
    $args = [
        'type'=>'shop_order', 'parent'=>0, 'status'=>['processing','partially-paid','completed'],
        'limit'=>100, 'orderby'=>'date', 'order'=>'DESC', 'return'=>'objects',
    ];
    if ($range) {
        $from = new DateTimeImmutable('today', new DateTimeZone('Europe/Amsterdam'));
        $args['date_created'] = '>=' . $from->modify('-'.($range-1).' days')->getTimestamp();
    }
    $numbers = mauyi_pack_results(wc_get_orders($args));
    $count = $numbers['single'] + $numbers['duo'] + $numbers['trio'];
    $mixed = $numbers['milk'] + $numbers['cream'] + $numbers['both'];
    ?>
    <section class="ma-flow" aria-labelledby="ma-orders-title">
        <h2 id="ma-orders-title">Verpakkingskeuzes bij bestellingen</h2>
        <?php if (!$count) : ?>
            <p>Er zijn nog geen echte betaalde of deels betaalde orders met een flaconkeuze in deze selectie. Proeforders en aanmeldingen tellen hier niet mee.</p>
        <?php else : ?>
            <div class="ma-preferences">
                <span><b><?php echo (int)$numbers['single']; ?></b> één flacon</span>
                <span><b><?php echo (int)$numbers['duo']; ?></b> duo</span>
                <span><b><?php echo (int)$numbers['trio']; ?></b> trio</span>
                <span><b><?php echo (int)$numbers['milk']; ?></b> met melk</span>
                <span><b><?php echo (int)$numbers['cream']; ?></b> met crème</span>
                <span><b><?php echo (int)$numbers['both']; ?></b> met allebei</span>
            </div>
            <p><b><?php echo esc_html(number_format_i18n(100*$mixed/$count,1)); ?>%</b> koos een of beide extra producten. De totale orderwaarde veranderde in de kassa met <b><?php echo esc_html(mauyi_order_money($numbers['delta'])); ?></b> ten opzichte van de eerste keuze.</p>
            <div class="ma-preferences">
                <span><b><?php echo (int)$numbers['upgrade']; ?></b> meer serums</span>
                <span><b><?php echo (int)$numbers['downgrade']; ?></b> minder serums</span>
                <span><b><?php echo (int)$numbers['added']; ?></b> extra toegevoegd</span>
                <span><b><?php echo (int)$numbers['dropped']; ?></b> extra verwijderd</span>
            </div>
            <p>Gemiddelde orderwaarde <b><?php echo esc_html(mauyi_order_money((int)round($numbers['value']/$count))); ?></b>.
              Over alle orders samen is <b><?php echo esc_html(mauyi_order_money($numbers['paid'])); ?></b> via WooCommerce betaald
              van <b><?php echo esc_html(mauyi_order_money($numbers['value'])); ?></b> aan bestellingen.</p>
        <?php endif; ?>
        <h3>Bestellingen na een mail of bewaarde keuze</h3>
        <div class="ma-ab-results">
        <?php foreach (['a'=>'A · Product','b'=>'B · Gebruik','keuze'=>'Bewaarde keuze per mail','mandje'=>'Winkelmandmail','herhaal'=>'Herhaalmail','bewaard'=>'Bewaard op apparaat'] as $v=>$label) : ?>
            <div>
                <h4><?= esc_html($label) ?></h4>
                <p><b><?= (int)$numbers[$v.'_orders'] ?></b> met een betaling, waarvan <?= (int)$numbers[$v.'_full'] ?> volledig betaald</p>
                <p>Betaald via de kassa <b><?= esc_html(mauyi_order_money($numbers[$v.'_paid'])) ?></b></p>
            </div>
        <?php endforeach; ?>
        </div>
        <p>Deze vergelijking gebruikt de eerste campagnelink per tabblad. Een gedeelde link kan meetellen. Beoordeel een campagne pas met de aantallen afgeleverde berichten per ontwerp. De winkel meet geen geopende e-mails.</p>
        <p>We vergelijken de eerste keuze bij de kassa met de uiteindelijke bestelling. Bij omwisselen kan één order zowel een toevoeging als een verwijdering hebben. Het verschil is geen bewijs van extra omzet door de aanbeveling. De telling kijkt naar de 100 recentste betaalde of deels betaalde hoofdorders uit deze periode. Testorders en terugbetaalde hoofdorders vallen af. Controleer de nettobijschrijving per order apart.</p>
    </section>
    <?php
}
