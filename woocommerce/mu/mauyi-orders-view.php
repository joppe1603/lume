<?php
/** Plugin Name: MAUYI Orderverwerking */
defined('ABSPATH') || exit;

function mauyi_order_desk_assets() {
    wp_enqueue_style('mauyi-report', plugins_url('mauyi-interest.css', __FILE__), [], '1.2.0');
    wp_enqueue_style('mauyi-orders', plugins_url('mauyi-orders.css', __FILE__), ['mauyi-report'], '1.0.0');
    wp_enqueue_script('mauyi-orders', plugins_url('mauyi-orders.js', __FILE__), [], '1.0.0', true);
}

function mauyi_order_money($cents) {
    return '€' . number_format((int) $cents / 100, 2, ',', '.');
}

function mauyi_order_values($net, $cost, $collected = null) {
    $limits = $collected === null ? '' : ' data-collected="' . (int) $collected . '"';
    ?>
    <div class="ma-funds"<?php echo $limits; // Integer only. ?>>
        <?php foreach (['received'=>['Nettobijschrijving (€)', $net], 'cost'=>['Selfnamed-totaal (€)', $cost]] as $field=>[$label,$value]) : ?>
            <label><?php echo esc_html($label); ?>
                <input type="text" name="<?php echo esc_attr($field); ?>" inputmode="decimal" autocomplete="off" maxlength="8"
                       placeholder="0,00" required value="<?php echo $value ? esc_attr(number_format($value/100, 2, ',', '')) : ''; ?>">
            </label>
        <?php endforeach; ?>
        <output role="status" aria-live="polite">
            <?php
            if ($net && $cost && $collected !== null && $net > $collected) {
                echo 'De bijschrijving is hoger dan het betaalde bedrag. Controleer de betaling.';
            } elseif ($net && $cost) {
                echo esc_html(($net < $cost ? 'Tekort ' : 'Over na inkoop ') . mauyi_order_money(abs($net - $cost)));
            } else {
                echo 'Vul beide bedragen in.';
            }
            ?>
        </output>
    </div>
    <?php
}

function mauyi_order_desk_link($selection, $page = 1) {
    return add_query_arg(['page'=>'mauyi-fulfilment', 'weergave'=>$selection, 'paged'=>(int) $page], admin_url('admin.php'));
}

function mauyi_order_desk_page() {
    if (!current_user_can('manage_woocommerce')) {
        wp_die('Geen toegang.', '', ['response'=>403]);
    }
    global $wpdb;
    $table = mauyi_jobs_table();
    $views = [
        'open' => ['Open orders', "rehearsal=0 AND state<>'delivered'"],
        'geleverd' => ['Geleverd', "rehearsal=0 AND state='delivered'"],
        'proef' => ['Proeforders', 'rehearsal=1'],
    ];
    $selection = is_string($_GET['weergave'] ?? null) ? sanitize_key(wp_unslash($_GET['weergave'])) : 'open';
    if (!isset($views[$selection])) $selection = 'open';
    $page = max(1, absint($_GET['paged'] ?? 1));
    $counts = $wpdb->get_row("SELECT COUNT(CASE WHEN rehearsal=0 AND state<>'delivered' THEN 1 END) AS active_count,
        COUNT(CASE WHEN rehearsal=0 AND state='delivered' THEN 1 END) AS delivered_count,
        COUNT(CASE WHEN rehearsal=1 THEN 1 END) AS test_count FROM $table");
    if (!$counts || $wpdb->last_error) {
        echo '<div class="notice notice-error"><p>Het orderoverzicht kon niet worden geladen.</p></div>';
        return;
    }
    $totals = ['open'=>$counts->active_count, 'geleverd'=>$counts->delivered_count, 'proef'=>$counts->test_count];
    $where = $views[$selection][1];
    $pages = max(1, (int) ceil($totals[$selection] / 25));
    $page = min($pages, $page);
    $rows = $wpdb->get_results($wpdb->prepare("SELECT * FROM $table WHERE $where ORDER BY updated_at DESC, order_id DESC LIMIT 25 OFFSET %d", ($page-1)*25));
    if (!is_array($rows) || $wpdb->last_error) {
        echo '<div class="notice notice-error"><p>De orders konden niet worden geladen.</p></div>';
        return;
    }
    $linked = class_exists('Selfnamed\Model\Setup') && (new Selfnamed\Model\Setup())->is_ready();
    $open = mauyi_is_open();
    $send_enabled = $open && get_option('mauyi_selfnamed_dispatch_enabled') === 'yes';
    ?>
    <div class="wrap ma-report ma-orders">
        <header class="ma-report-head">
            <div>
                <span>MAUYI &nbsp; / &nbsp; Jelly Serum</span>
                <h1>Orderverwerking</h1>
            </div>
            <a href="<?php echo esc_url(admin_url('admin.php?page=mauyi-withdrawals')); ?>">Herroepingen</a>
            <a href="<?php echo esc_url(admin_url('admin.php?page=mauyi-interest')); ?>">Naar aanmeldingen</a>
        </header>
        <dl class="ma-report-counts">
            <div><dt>Kassa</dt><dd><?php echo $open ? 'Live' : 'Testmodus'; ?></dd></div>
            <div><dt>Selfnamed</dt><dd><?php echo $linked ? 'Gekoppeld' : 'Controle nodig'; ?></dd></div>
            <div><dt>Orderverwerking</dt><dd><?php echo function_exists('ma_auto_mode') && ma_auto_mode() ? (ma_auto_active() ? 'Automatisch' : 'Gepauzeerd') : 'Handmatig'; ?></dd></div>
        </dl>
        <?php if (function_exists('ma_auto_mode') && ma_auto_mode()) : ?>
            <p>De winkel controleert betaling, bijschrijving en kosten. Alleen uitzonderingen vragen aandacht. Plaats geen tweede bestelling bij Selfnamed.</p>
        <?php else : ?>
            <p>Controleer de bijschrijving en de totale kosten bij Selfnamed, inclusief bezorging, toeslagen en btw.</p>
        <?php endif; ?>
        <details class="ma-estimate">
            <summary>Dekking berekenen zonder bestelling</summary>
            <p>Probeer hier een scenario. De bedragen blijven in dit venster. Een positief verschil zegt alleen of je nu genoeg hebt voor de leverancier.</p>
            <?php mauyi_order_values(0, 0); ?>
            <noscript>Zet JavaScript aan voor deze losse berekening.</noscript>
        </details>
        <nav class="ma-period" aria-label="Selecteer orders">
            <?php foreach ($views as $key=>[$caption]) : ?>
                <a href="<?php echo esc_url(mauyi_order_desk_link($key)); ?>" <?php echo $selection === $key ? 'aria-current="page"' : ''; ?>><?php echo esc_html($caption . ' (' . number_format_i18n((int) $totals[$key]) . ')'); ?></a>
            <?php endforeach; ?>
        </nav>
        <?php if (!$rows) : ?>
            <section>
                <h2><?php echo esc_html(['open'=>'Geen open orders', 'geleverd'=>'Nog geen geleverde orders', 'proef'=>'Geen proeforders'][$selection]); ?></h2>
                <?php if ($selection === 'open') : ?>
                    <p><?php echo $open ? 'Een betaalde of deels betaalde bestelling van het Jelly Serum verschijnt hier zodra WooCommerce de betaling heeft verwerkt.' : 'De kassa staat in testmodus. Bekijk de proeforders om de stappen te doorlopen.'; ?></p>
                <?php endif; ?>
            </section>
        <?php endif; ?>
        <?php foreach ($rows as $row) mauyi_order_card($row, $send_enabled, $open, $linked); ?>
        <?php if ($pages > 1) : ?>
            <nav class="ma-report-pages" aria-label="Bladeren door orders">
                <?php if ($page > 1) : ?><a href="<?php echo esc_url(mauyi_order_desk_link($selection, $page-1)); ?>">Vorige pagina</a><?php endif; ?>
                <span>Pagina <?php echo (int) $page; ?> van <?php echo (int) $pages; ?></span>
                <?php if ($page < $pages) : ?><a href="<?php echo esc_url(mauyi_order_desk_link($selection, $page+1)); ?>">Volgende pagina</a><?php endif; ?>
            </nav>
        <?php endif; ?>
    </div>
    <?php
}

function mauyi_order_card($row, $send_enabled, $open, $linked) {
    $id = (int) $row->order_id;
    $order = mauyi_fulfilment_order($id);
    $test = (bool) $row->rehearsal;
    $net = (int) $row->received_cents;
    $cost = (int) $row->cost_cents;
    $status = mauyi_job_labels()[$row->state] ?? 'Controle nodig';
    $valid = $order && $order->get_id() === $id && mauyi_fulfilment_paid($order)
        && ($order->get_meta('_mauyi_testorder') === 'yes') === $test && ($test || $open);
    $collectable = $valid ? mauyi_collected_cents($order) : 0;
    $covered = mauyi_verified_coverage($row, $collectable);
    $automatic = !$test && function_exists('ma_auto_mode') && ma_auto_mode();
    $problem = $order && function_exists('ma_auto_issues') ? (ma_auto_issues()[$order->get_meta('_ma_sale_issue')] ?? '') : '';
    if (!$valid) $status = 'Geblokkeerd';
    elseif (!$covered && in_array($row->state, ['ready','reserved'], true)) $status = 'Controleer de betaling';
    ?>
    <section class="ma-order" id="ma-order-<?php echo $id; ?>">
        <header>
            <h2>
                <?php if ($order) : ?>
                    <a href="<?php echo esc_url($order->get_edit_order_url()); ?>"><?php echo $test ? 'Proeforder' : 'Order'; ?> <?php echo $id; ?></a>
                <?php else : ?>
                    Order <?php echo $id; ?>
                <?php endif; ?>
            </h2>
            <strong><?php echo esc_html($problem?:$status); ?></strong>
        </header>
        <?php if ($test) : ?><p>Simulatie zonder productie, verzending of incasso.</p><?php endif; ?>
        <?php if (!$valid) : ?>
            <p>Controleer het artikel, de winkelmodus, de betaalstatus en eventuele terugbetalingen.</p>
        <?php else : ?>
            <p>Gebruik het eindbedrag voor alle producten op dit adres, inclusief verzending en btw.</p>
            <ul><?php foreach ($order->get_items() as $item) :
                $product = $item->get_product();
                $total = (int)round(100*((float)$item->get_total()+(float)$item->get_total_tax())); ?>
                <li><b><?php echo (int)$item->get_quantity().' × '.esc_html($item->get_name()); ?></b> · <?php echo esc_html(mauyi_order_money($total)); ?>
                    <small>Selfnamed <?php echo esc_html((string)$product->get_meta('_selfnamed_product_id')); ?></small></li>
            <?php endforeach; ?></ul>
            <p>Betaald via de kassa <b><?php echo esc_html(mauyi_order_money($collectable)); ?></b> van <?php echo esc_html(mauyi_order_money((int) round((float) $order->get_total() * 100))); ?>.</p>
            <?php if ($row->supplier_ref) : ?><p>Leveranciersreferentie <b><?php echo esc_html($row->supplier_ref); ?></b></p><?php endif; ?>
            <?php if ($row->tracking) : ?><p>Verzendgegevens <b><?php echo esc_html($row->tracking); ?></b></p><?php endif; ?>
            <?php if (!in_array($row->state, ['waiting','held','ready'], true)) : ?>
                <p>Bijgeschreven <?php echo esc_html(mauyi_order_money($net)); ?> · Inkoop <?php echo esc_html(mauyi_order_money($cost)); ?> · Verschil <?php echo esc_html(mauyi_order_money($net - $cost)); ?></p>
            <?php endif; ?>
            <?php if ($row->state === 'delivered') : ?>
                <p>Controleer of er nog een deelbetaling openstaat in de hoofdorder.</p>
            <?php else : ?>
                <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
                    <?php wp_nonce_field('mauyi_fulfilment_' . $id, 'mauyi_token_' . $id, false); ?>
                    <input type="hidden" name="action" value="mauyi_fulfilment">
                    <input type="hidden" name="order_id" value="<?php echo $id; ?>">
                    <?php if ($automatic && in_array($row->state, ['waiting','held','ready','reserved'], true)) : ?>
                        <p>Automatische controle. Bij een afwijking blijft de bestelling staan. Corrigeer de oorzaak voordat je de controle opnieuw laat lopen.</p>
                    <?php elseif (in_array($row->state, ['waiting','held','ready'], true)) : ?>
                        <?php mauyi_order_values($net, $cost, $collectable); ?>
                        <label>Uitbetalingsreferentie
                            <input name="evidence" required maxlength="120" autocomplete="off" value="<?php echo esc_attr($row->evidence); ?>">
                        </label>
                        <div class="ma-order-actions">
                            <button name="step" value="assess" class="ma-copy">Controleer dekking</button>
                            <?php if ($row->state === 'ready' && $covered && ($test || !$send_enabled || $linked)) : ?>
                                <button name="step" value="reserve" class="ma-copy"><?php echo $test ? 'Simuleer vrijgave' : ($send_enabled ? 'Geef vrij voor verzending naar Selfnamed' : 'Reserveer voor handmatige inkoop'); ?></button>
                            <?php endif; ?>
                        </div>
                        <?php if ($row->state === 'ready' && !$test) : ?>
                            <p><?php echo $send_enabled ? 'Na vrijgave wordt de order automatisch naar Selfnamed gestuurd. Controleer eerst de actuele kosten en de koppeling.' : 'Reserveren legt de dekking vast. Je plaatst de leveranciersorder daarna zelf.'; ?></p>
                        <?php endif; ?>
                    <?php elseif (in_array($row->state, ['reserved','attempted'], true)) : ?>
                        <p>Controleer eerst of Selfnamed de bestelling al heeft ontvangen. Leg een bestaande leveranciersorder hieronder vast.</p>
                        <label>Leveranciersreferentie<input name="reference" maxlength="120" required></label>
                        <button name="step" value="reference" class="ma-copy">Leg leveranciersorder vast</button>
                    <?php elseif ($row->state === 'ordered') : ?>
                        <label>Vervoerder en verzendcode<input name="tracking" maxlength="180" required></label>
                        <button name="step" value="shipped" class="ma-copy"><?php echo $test ? 'Simuleer verzending' : 'Bevestig verzending en mail de klant'; ?></button>
                    <?php elseif ($row->state === 'shipped') : ?>
                        <p>Bevestig alleen als de klant het pakket heeft ontvangen. Bij een openstaand bedrag volgt een betaalverzoek.</p>
                        <button name="step" value="delivered" class="ma-copy"><?php echo $test ? 'Simuleer levering' : 'Bevestig ontvangst door de klant'; ?></button>
                    <?php endif; ?>
                </form>
            <?php endif; ?>
        <?php endif; ?>
    </section>
    <?php
}
