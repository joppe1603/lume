<?php
/** Plugin Name: MAUYI Jelly Serum registrations */
defined('ABSPATH') || exit;

function mauyi_interest_assets() {
    $version = '1.2.0';
    wp_enqueue_style('mauyi-interest', plugins_url('mauyi-interest.css', __FILE__), [], $version);
    wp_enqueue_script('mauyi-interest', plugins_url('mauyi-interest.js', __FILE__), [], $version, true);
}

function mauyi_interest_url($range, $source = '', $page = 1) {
    $args = ['page' => 'mauyi-interest', 'periode' => (int) $range];
    if ($source !== '') $args['ingang'] = $source;
    if ($page > 1) $args['paged'] = (int) $page;
    return add_query_arg($args, admin_url('admin.php'));
}

function mauyi_interest_report() {
    if (!current_user_can('manage_woocommerce')) {
        wp_die('Geen toegang.', '', ['response' => 403]);
    }
    global $wpdb;
    $table = $wpdb->prefix . 'mauyi_interest';
    $range = absint($_GET['periode'] ?? 0);
    if (!in_array($range, [0, 7, 30], true)) $range = 0;
    $source = isset($_GET['ingang']) && is_string($_GET['ingang']) ? sanitize_key(wp_unslash($_GET['ingang'])) : '';
    $page = max(1, absint($_GET['paged'] ?? 1));
    $size = 50;
    $zone = new DateTimeZone('Europe/Amsterdam');
    $today = new DateTimeImmutable('today', $zone);
    $from = [];
    foreach ([7, 30] as $days) {
        $from[$days] = $today->modify('-' . ($days - 1) . ' days')->setTimezone(new DateTimeZone('UTC'))->format('Y-m-d H:i:s');
    }
    $counts = $wpdb->get_row($wpdb->prepare(
        "SELECT COUNT(*) AS active, COUNT(CASE WHEN created_at >= %s THEN 1 END) AS week_count,
        COUNT(CASE WHEN created_at >= %s THEN 1 END) AS month_count FROM $table", $from[7], $from[30]
    ));
    $where = $range ? $wpdb->prepare(' WHERE created_at >= %s', $from[$range]) : '';
    $sources = $wpdb->get_results("SELECT source, COUNT(*) AS total, SUM(pack='duo') AS duo, SUM(pack='single') AS single_count FROM $table$where GROUP BY source ORDER BY total DESC, source ASC");
    if (!$counts || !is_array($sources) || $wpdb->last_error) {
        echo '<div class="notice notice-error"><p>Het overzicht kon niet worden geladen. Probeer het later opnieuw.</p></div>';
        return;
    }
    $per_source = array_column($sources, 'total', 'source');
    if (!isset($per_source[$source])) $source = '';
    $total = $source === '' ? array_sum($per_source) : (int) $per_source[$source];
    $pages = max(1, (int) ceil($total / $size));
    $page = min($pages, $page);
    if ($source !== '') {
        $where .= $wpdb->prepare(($where ? ' AND' : ' WHERE') . ' source = %s', $source);
    }
    $limit = $wpdb->prepare(' LIMIT %d OFFSET %d', $size, ($page - 1) * $size);
    $rows = $wpdb->get_results("SELECT email, source, pack, placement, created_at FROM $table$where ORDER BY id DESC$limit");
    if (!is_array($rows) || $wpdb->last_error) {
        echo '<div class="notice notice-error"><p>De lijst kon niet worden geladen. Probeer het later opnieuw.</p></div>';
        return;
    }
    mauyi_interest_view($counts, $sources, $rows, $zone, $range, $source, $total, $page, $pages);
}

function mauyi_interest_view($counts, $sources, $rows, $zone, $range, $source, $total, $page, $pages) {
    $ranges = [0 => 'Alle aanmeldingen', 30 => 'Laatste 30 dagen', 7 => 'Laatste 7 dagen'];
    $all = array_sum(array_column($sources, 'total'));
    $site = 'https://mauyi.nl';
    $shown = $source ? array_filter($sources, static fn($s)=>$s->source === $source) : $sources;
    $duo = array_sum(array_column($shown, 'duo'));
    $single = array_sum(array_column($shown, 'single_count'));
    $choices = ['single'=>'1 flacon','duo'=>'Duo'];
    $labels = [
        'product'=>'Productpagina', 'serumtest'=>'Serumtest', 'menu'=>'Menu', 'home-balk'=>'Winkelbalk',
        'home-final'=>'Homepage', 'aankondiging'=>'Bovenbalk', 'hub-balk'=>'Vergelijking',
        'samen'=>'Duo op homepage', 'gids'=>'Gids of Journal', 'overig'=>'Andere pagina',
    ];
    ?>
    <div class="wrap ma-report">
        <header class="ma-report-head">
            <div>
                <span>MAUYI &nbsp; / &nbsp; Jelly Serum</span>
                <h1>Aanmeldingen</h1>
            </div>
            <a href="<?php echo esc_url($site . '/products/jelly-serum'); ?>" rel="noopener" target="_blank">Bekijk het serum</a>
        </header>
        <p>Hier staan de e-mailadressen voor het eenmalige lanceringsbericht. Ieder adres telt één keer. Na afmelding verdwijnt het ook uit de telling.</p>
        <dl class="ma-report-counts">
            <?php foreach ([
                'Actief in totaal' => $counts->active,
                'Aangemeld in 30 dagen' => $counts->month_count,
                'Aangemeld in 7 dagen' => $counts->week_count,
            ] as $caption => $value) : ?>
                <div><dt><?php echo esc_html($caption); ?></dt><dd><?php echo esc_html(number_format_i18n((int) $value)); ?></dd></div>
            <?php endforeach; ?>
        </dl>
        <nav class="ma-period" aria-label="Periode van de aanmeldingen">
            <?php foreach ($ranges as $days => $label) : ?>
                <a href="<?php echo esc_url(mauyi_interest_url($days)); ?>" <?php echo $days === $range ? 'aria-current="page"' : ''; ?>><?php echo esc_html($label); ?></a>
            <?php endforeach; ?>
        </nav>
        <?php if (function_exists('mauyi_flow_report')) mauyi_flow_report($range); ?>
        <?php if (function_exists('mauyi_pack_dashboard')) mauyi_pack_dashboard($range); ?>
        <div class="ma-report-columns">
            <section aria-labelledby="ma-sources">
                <h2 id="ma-sources">Waar kwamen ze binnen?</h2>
                <?php if ($all) : ?>
                    <p>Kies een bron om de lijst te filteren. De eerste herkende link bepaalt de bron.</p>
                    <ul class="ma-source-list">
                        <?php foreach ($sources as $item) : ?>
                            <li>
                                <a href="<?php echo esc_url(mauyi_interest_url($range, $item->source)); ?>#ma-registrations" <?php echo $item->source === $source ? 'aria-current="true"' : ''; ?>>
                                    <span><?php echo esc_html($item->source); ?></span>
                                    <strong><?php echo esc_html(number_format_i18n((int) $item->total)); ?><?php if (!empty($item->duo)) echo ' · ' . (int)$item->duo . ' duo'; ?></strong>
                                    <meter aria-label="<?php echo esc_attr('Aandeel van ' . $item->source); ?>" min="0" max="<?php echo (int) $all; ?>" value="<?php echo (int) $item->total; ?>"></meter>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                <?php else : ?>
                    <p>Er zijn nog geen actieve aanmeldingen in deze periode. Zodra iemand zich aanmeldt, zie je hier via welke link dat gebeurde.</p>
                <?php endif; ?>
            </section>
            <section aria-labelledby="ma-creator">
                <h2 id="ma-creator">Campagnelink maken</h2>
                <p>Geef elke post een eigen naam, bijvoorbeeld ‘ochtend’ of ‘geltextuur’. Gebruik alleen de campagnenaam, zonder persoonsgegevens.</p>
                <div class="ma-builder">
                    <div class="ma-presets" role="group" aria-label="Campagnevoorbeelden">
                        <button type="button" data-route="samen">Samen bestellen</button>
                        <button type="button" data-route="kaart">Routinekaart</button>
                        <button type="button" data-route="makeup">Onder make-up</button>
                        <button type="button" data-route="prijs">Prijs per ml</button>
                    </div>
                    <label>Kanaal
                        <select id="ma-channel">
                            <?php foreach (['instagram' => 'Instagram', 'tiktok' => 'TikTok', 'meta' => 'Meta Ads', 'google' => 'Google', 'ads' => 'Overige advertenties'] as $tag => $label) : ?>
                                <option value="<?php echo esc_attr($tag); ?>"><?php echo esc_html($label); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </label>
                    <label>Campagnenaam<input id="ma-name" type="text" value="ochtend" maxlength="48" autocomplete="off"></label>
                    <label>Landingspagina
                        <select id="ma-path">
                            <?php foreach (['/' => 'Homepage', '/products/jelly-serum' => 'Jelly Serum', '/products/jelly-serum?set=duo' => 'Duo met twee flacons', '/products/jelly-serum#verkrijgbaar' => 'Direct naar de keuze', '/products/jelly-serum#zo-gebruik-je-het' => 'Serum aanbrengen', '/products/jelly-serum#formule' => 'Etiket en geur', '/serumtest' => 'Serumtest', '/routine' => 'Routine', '/ingredients' => 'Ingrediënten', '/journal' => 'Journal', '/hyaluronzuur-serum/onder-make-up' => 'Serum onder make-up', '/hyaluronzuur-serum/ochtend-of-avond' => 'Ochtend of avond', '/hyaluronzuur-serum#prijs' => 'Prijsvergelijker', '/hyaluronzuur-serum' => 'Serums vergelijken'] as $path => $label) : ?>
                                <option value="<?php echo esc_attr($path); ?>"><?php echo esc_html($label); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </label>
                    <label>Link<input id="ma-url" type="url" readonly value="<?php echo esc_attr($site . '/?via=instagram-ochtend'); ?>"></label>
                    <button class="ma-copy" type="button" disabled>Kopieer link</button>
                    <span id="ma-copy-state" role="status"></span>
                    <p class="ma-example" hidden></p>
                </div>
                <noscript>Schakel JavaScript in om de link te personaliseren.</noscript>
            </section>
        </div>
        <section id="ma-registrations" aria-labelledby="ma-list-title">
            <h2 id="ma-list-title"><?php echo esc_html($source ? 'Bron ' . $source : $ranges[$range]); ?> <span>(<?php echo esc_html(number_format_i18n((int) $total)); ?>)</span></h2>
            <?php if ($source !== '') : ?>
                <a href="<?php echo esc_url(mauyi_interest_url($range)); ?>#ma-registrations">Alle bronnen tonen</a>
            <?php endif; ?>
            <?php if ($rows) : ?>
                <div class="ma-preferences">
                    <span><b><?php echo (int)$single; ?></b> één flacon</span>
                    <span><b><?php echo (int)$duo; ?></b> duo</span>
                    <span><b><?php echo (int)($total - $single - $duo); ?></b> zonder keuze</span>
                </div>
                <p>Dit is de selectie bij de eerste aanmelding. Een aanmelding is vrijblijvend. Alleen adressen op deze lijst krijgen het eenmalige lanceringsbericht.</p>
                <p>De tijden hieronder zijn Nederlandse tijden. Periodes zijn inclusief vandaag.</p>
                <div class="ma-report-scroll" tabindex="0" role="region" aria-label="Aanmeldingen per e-mailadres">
                    <table class="widefat striped">
                        <thead><tr><th scope="col">E-mailadres</th><th scope="col">Bron</th><th scope="col">Formulier</th><th scope="col">Interesse</th><th scope="col">Aangemeld</th></tr></thead>
                        <tbody>
                        <?php foreach ($rows as $item) : ?>
                            <tr>
                                <td><?php echo esc_html($item->email); ?></td>
                                <td><?php echo esc_html($item->source); ?></td>
                                <td><?php echo esc_html($labels[$item->placement ?? ''] ?? '—'); ?></td>
                                <td><?php echo esc_html($choices[$item->pack ?? ''] ?? 'Geen keuze'); ?></td>
                                <td><?php echo esc_html(wp_date('j M Y, H:i', strtotime($item->created_at . ' UTC'), $zone)); ?></td>
                            </tr>
                        <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
                <?php if ($pages > 1) : ?>
                    <nav class="ma-report-pages" aria-label="Bladeren door aanmeldingen">
                        <?php if ($page > 1) : ?><a href="<?php echo esc_url(mauyi_interest_url($range, $source, $page-1)); ?>#ma-registrations">Vorige pagina</a><?php endif; ?>
                        <span>Pagina <?php echo (int) $page; ?> van <?php echo (int) $pages; ?></span>
                        <?php if ($page < $pages) : ?><a href="<?php echo esc_url(mauyi_interest_url($range, $source, $page+1)); ?>#ma-registrations">Volgende pagina</a><?php endif; ?>
                    </nav>
                <?php endif; ?>
            <?php else : ?>
                <p>In deze periode staan er geen actieve adressen op de lijst.</p>
            <?php endif; ?>
        </section>
    </div>
    <?php
}
