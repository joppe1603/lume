<?php
/** Plugin Name: MAUYI verkooproutes en eerdere toestemming */
defined('ABSPATH') || exit;

function mauyi_interest_assets() {
    $version = '1.7.0';
    wp_enqueue_style('mauyi-interest', plugins_url('mauyi-interest.css', __FILE__), [], $version);
    wp_enqueue_script('mauyi-interest', plugins_url('mauyi-interest.js', __FILE__), [], $version, true);
}

function mauyi_interest_url($range, $source = '', $page = 1, $filter = '') {
    $args = ['page' => 'mauyi-interest', 'periode' => (int) $range];
    if (($_GET['archief'] ?? '') === '1') $args['archief'] = '1';
    if ($source !== '') $args['ingang'] = $source;
    if ($filter !== '') $args['keuze'] = $filter;
    if ($page > 1) $args['paged'] = (int) $page;
    return add_query_arg($args, admin_url('admin.php'));
}

function mauyi_interest_report() {
    if (!current_user_can('manage_woocommerce')) {
        wp_die('Geen toegang.', '', ['response' => 403]);
    }
    $range = absint($_GET['periode'] ?? 0);
    if (!in_array($range, [0, 7, 30], true)) $range = 0;
    // Loading the collection or building a link must not fetch the old address list.
    if (($_GET['archief'] ?? '') !== '1') {
        mauyi_interest_view(null, [], [], null, $range, '', 0, 1, 1);
        return;
    }
    global $wpdb;
    $table = $wpdb->prefix . 'mauyi_interest';
    $source = isset($_GET['ingang']) && is_string($_GET['ingang']) ? sanitize_key(wp_unslash($_GET['ingang'])) : '';
    $filter = is_string($_GET['keuze'] ?? null) ? sanitize_key(wp_unslash($_GET['keuze'])) : '';
    if (!isset(mauyi_launch_options()[$filter])) $filter = '';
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
    $sources = $wpdb->get_results("SELECT source, COUNT(*) AS total, SUM(pack='duo') AS duo, SUM(pack='trio') AS trio, SUM(pack='single') AS single_count, SUM(extras IN ('milk','cream','both')) AS companions FROM $table$where GROUP BY source ORDER BY total DESC, source ASC");
    if (!$counts || !is_array($sources) || $wpdb->last_error) {
        echo '<div class="notice notice-error"><p>Het overzicht kon niet worden geladen. Probeer het later opnieuw.</p></div>';
        return;
    }
    $per_source = array_column($sources, 'total', 'source');
    if (!isset($per_source[$source])) $source = '';
    $total = $source === '' ? array_sum($per_source) : (int) $per_source[$source];
    if ($source !== '') {
        $where .= $wpdb->prepare(($where ? ' AND' : ' WHERE') . ' source = %s', $source);
    }
    $groups = $wpdb->get_results("SELECT pack, extras, COUNT(*) AS amount FROM $table$where GROUP BY pack,extras");
    if (!is_array($groups) || $wpdb->last_error) {
        echo '<div class="notice notice-error"><p>Productkeuzes konden niet worden geladen.</p></div>';
        return;
    }
    if ($filter) {
        $segment = mauyi_launch_options()[$filter];
        $where .= $wpdb->prepare(($where ? ' AND' : ' WHERE') . " COALESCE(NULLIF(pack,''),'single') = %s AND COALESCE(NULLIF(extras,''),'none') = %s", $segment['pack'], $segment['extras']);
        $total = 0;
        foreach ($groups as $g) if (mauyi_launch_segment($g->pack,$g->extras) === $filter) $total += (int)$g->amount;
    }
    $pages = max(1, (int) ceil($total / $size));
    $page = min($pages, $page);
    $limit = $wpdb->prepare(' LIMIT %d OFFSET %d', $size, ($page - 1) * $size);
    $rows = $wpdb->get_results("SELECT id, email, source, pack, extras, placement, created_at FROM $table$where ORDER BY id DESC$limit");
    if (!is_array($rows) || $wpdb->last_error) {
        echo '<div class="notice notice-error"><p>De lijst kon niet worden geladen. Probeer het later opnieuw.</p></div>';
        return;
    }
    mauyi_interest_view($counts, $sources, $rows, $zone, $range, $source, $total, $page, $pages, $groups, $filter);
}

// The link builder only uses store routes and products in the fulfilment catalogue.
// Keep historical consent records separate. This function has no send path.
function mauyi_collection_links() {
    return [
        'collectie' => ['Alle producten', '/shop', 'Begin bij een categorie of zoek een product op naam.'],
        'gezicht' => ['Gezicht', '/shop/gezicht', 'Van reiniger tot gezichtscrème. Kies de stap die je aan je verzorging wilt toevoegen.'],
        'haar' => ['Haar', '/shop/haar', 'Vergelijk shampoo, verzorging en styling voor je haar.'],
        'lichaam' => ['Lichaam', '/shop/lichaam', 'Kies een wasgel voor onder de douche of vergelijk texturen voor daarna.'],
        'makeup' => ['Make-up', '/shop/make-up', 'Kijk naar de ondertoon en vergelijk tinten voor je gezicht en lippen.'],
        'geur' => ['Huisgeuren', '/shop/huis', 'Bekijk geurkaarsen en vergelijk de geurnoten.'],
        'minis' => ['Mini’s', '/shop/minis', 'Welke verzorging wil je in een klein formaat meenemen?'],
        'cadeau' => ['Cadeaus', '/routine/cadeau', 'Vergelijk cadeau-ideeën en kies de producten die je wilt geven.'],
        'vitamine-c' => ['Vitamine C', '/journal/vitamine-c-serum-gids#vraag-vitamine-c-hoe-vaak', 'Hoe vaak gebruik je vitamine C? Lees hoe je het serum combineert met crème en zonnebrand.'],
        'krullen' => ['Krullen', '/routine/krullen', 'Van wassen tot styling. Kies de stap die bij je krullen past.'],
        'tintkeuze' => ['Je tint kiezen', '/routine/tint-kiezen', 'Bekijk je ondertoon in daglicht en vergelijk verschillende tinten.'],
        'cremes' => ['Crèmes', '/shop/gezicht/gezichtscremes#vergelijken', 'Vergelijk gezichtscrèmes op textuur, parfum en inhoud.'],
        'wastafel' => ['Keuzehulp', '/keuzehulp', 'Zoek je verzorging voor je gezicht, haar of lichaam? Begin bij de keuzehulp.'],
        'ochtend' => ['Ochtendroutine', '/routine/ochtend', 'Een reiniger, serum of crème. Kies zelf wat past bij je ochtend.'],
        'routinekaart' => ['Serumtest', '/serumtest', 'Na vier vragen weet je of een serum bij je huidige routine past.'],
        'prijscheck' => ['Prijs per ml', '/hyaluronzuur-serum#prijs', 'Vergelijk de prijs per ml van twee flacons en neem de bezorgkosten mee.'],
        'reinigen' => ['Reiniging', '/shop/gezicht/reiniging#vergelijken', 'Hoe wil je ’s avonds je make-up verwijderen? Vergelijk gezichtsreinigers.'],
        'onder-makeup' => ['Onder make-up', '/hyaluronzuur-serum/onder-make-up', 'Wat kun je doen als je verzorging gaat rollen onder je make-up?'],
    ];
}

function mauyi_collection_products() {
    $pages = [];
    if (!function_exists('ma_catalog')) return $pages;
    foreach (ma_catalog() as $row) {
        $slug = $row['slug'] ?? '';
        if (!is_string($slug) || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $slug)) continue;
        $name = trim(explode(' · ', (string) ($row['name'] ?? ''), 2)[0]);
        if ($name !== '') $pages['/products/' . $slug] ??= $name;
    }
    natcasesort($pages);
    return $pages;
}

function mauyi_collection_builder() {
    $links = mauyi_collection_links();
    $channels = mauyi_entry_campaigns();
    $products = mauyi_collection_products();
    ?>
    <section class="ma-route-builder" aria-labelledby="ma-creator">
        <h2 id="ma-creator">Campagnelink maken</h2>
        <p>Kies een pagina of een product. Controleer prijs en beschikbaarheid voordat je de link deelt. Hier kopieer je alleen een link.</p>
        <div class="ma-builder">
            <div class="ma-presets" role="group" aria-label="Kies een verkooproute">
                <?php foreach ($links as $key => [$title, $dest, $idea]) : ?>
                    <button type="button" data-route="<?= esc_attr($key) ?>" data-destination="<?= esc_attr($dest) ?>" data-example="<?= esc_attr($idea) ?>"><?= esc_html($title) ?></button>
                <?php endforeach; ?>
            </div>
            <label>Kanaal
                <select id="ma-channel">
                    <?php foreach (['instagram' => 'Instagram','tiktok' => 'TikTok','meta' => 'Meta Ads','google' => 'Google Ads','ads' => 'Overige advertenties'] as $tag => $label) :
                        $names = array_intersect(array_keys($links), $channels[$tag] ?? []); ?>
                        <option value="<?= esc_attr($tag) ?>" data-names="<?= esc_attr(implode(',', $names)) ?>"><?= esc_html($label) ?></option>
                    <?php endforeach; ?>
                </select>
            </label>
            <label>Invalshoek
                <select id="ma-name">
                    <?php foreach ($links as $key => [$title]) : ?>
                        <option value="<?= esc_attr($key) ?>"><?= esc_html($title) ?></option>
                    <?php endforeach; ?>
                </select>
            </label>
            <label>Bestemming
                <select id="ma-path">
                    <optgroup label="Collecties en advies">
                        <?php foreach ($links as [$title, $dest]) : ?>
                            <option value="<?= esc_attr($dest) ?>"><?= esc_html($title) ?></option>
                        <?php endforeach; ?>
                        <option value="/">Homepage</option>
                        <option value="/journal">Journal</option>
                        <option value="/routine">Alle routines</option>
                        <option value="/ingredients#etiketcheck">Etiketcheck</option>
                        <option value="/shop/gezicht/serums">Alle serums</option>
                    </optgroup>
                    <optgroup label="Producten">
                        <?php foreach ($products as $dest => $label) : ?>
                            <option value="<?= esc_attr($dest) ?>"><?= esc_html($label) ?></option>
                        <?php endforeach; ?>
                    </optgroup>
                </select>
            </label>
            <label>Link<input id="ma-url" type="url" readonly></label>
            <button type="button" class="ma-copy" disabled>Kopieer link</button>
            <span id="ma-copy-state" role="status"></span>
            <p class="ma-example" hidden></p>
        </div>
        <p>Alleen na toestemming telt een bezoek mee bij de statistieken. Een gedeelde link kan ook bezoeken van anderen opleveren.</p>
        <noscript>Schakel JavaScript in om een link te maken.</noscript>
    </section>
    <?php
}

function mauyi_interest_view($counts, $sources, $rows, $zone, $range, $source, $total, $page, $pages, $groups = [], $filter = '') {
    $ranges = [0 => 'Alle periodes', 30 => 'Laatste 30 dagen', 7 => 'Laatste 7 dagen'];
    $all = array_sum(array_column($sources, 'total'));
    $site = 'https://mauyi.nl';
    $shown = $source ? array_filter($sources, static fn($s)=>$s->source === $source) : $sources;
    $duo = array_sum(array_column($shown, 'duo'));
    $single = array_sum(array_column($shown, 'single_count'));
    $trio = array_sum(array_column($shown, 'trio'));
    $mixed = array_sum(array_column($shown, 'companions'));
    $choices = ['single'=>'1 flacon','duo'=>'Duo','trio'=>'Trio'];
    $options = ['milk'=>' + melk', 'cream'=>' + dagcrème', 'both'=>' + melk en dagcrème'];
    $labels = [
        'product'=>'Productpagina', 'serumtest'=>'Serumtest', 'menu'=>'Menu', 'home-balk'=>'Winkelbalk',
        'home-final'=>'Homepage', 'aankondiging'=>'Bovenbalk', 'hub-balk'=>'Vergelijking',
        'samen'=>'Samen bestellen', 'routine'=>'Routine', 'melk'=>'Reinigingsmelk', 'dagcreme'=>'Dagcrème', 'gids'=>'Gids of Journal', 'overig'=>'Andere pagina',
    ];
    ?>
    <div class="wrap ma-report">
        <header class="ma-report-head">
            <div>
                <span>MAUYI &nbsp; / &nbsp; Winkel</span>
                <h1>Verkooproutes</h1>
            </div>
            <a href="<?php echo esc_url($site . '/shop'); ?>" rel="noopener" target="_blank">Bekijk de winkel</a>
        </header>
        <nav class="ma-period" aria-label="Periode voor de tellingen">
            <?php foreach ($ranges as $days => $label) : ?>
                <a href="<?php echo esc_url(mauyi_interest_url($days)); ?>" <?php echo $days === $range ? 'aria-current="page"' : ''; ?>><?php echo esc_html($label); ?></a>
            <?php endforeach; ?>
        </nav>
        <?php if (function_exists('mauyi_flow_report')) mauyi_flow_report($range); ?>
        <?php mauyi_collection_builder(); ?>
        <details>
            <summary>Verpakkingskeuzes en aangevraagde herinneringen</summary>
            <?php if (function_exists('mauyi_pack_dashboard')) mauyi_pack_dashboard($range); ?>
            <?php if (function_exists('mauyi_reminder_panel')) mauyi_reminder_panel($filter); ?>
        </details>
        <?php if ($counts === null) : ?>
            <p><a href="<?= esc_url(add_query_arg('archief','1',mauyi_interest_url($range))) ?>#ma-registrations">Archief van eerdere aanmeldingen openen</a></p>
        </div>
        <?php return; endif; ?>
        <details open>
            <summary>Archief van eerdere aanmeldingen (<?= esc_html(number_format_i18n((int) $counts->active)) ?>)</summary>
            <p>Deze toestemming gold alleen voor het oorspronkelijk aangevraagde eenmalige bericht over Jelly Serum. De adressen mogen niet worden gebruikt voor andere producten of een nieuwsbrief. Afmeldingen blijven van kracht.</p>
            <section aria-labelledby="ma-sources">
                <h2 id="ma-sources">Waar kwamen ze binnen?</h2>
                <?php if ($all) : ?>
                    <p>Kies een bron om de lijst te filteren. De eerste herkende link bepaalt de bron.</p>
                    <ul class="ma-source-list">
                        <?php foreach ($sources as $item) : ?>
                            <li>
                                <a href="<?php echo esc_url(mauyi_interest_url($range, $item->source)); ?>#ma-registrations" <?php echo $item->source === $source ? 'aria-current="true"' : ''; ?>>
                                    <span><?php echo esc_html($item->source); ?></span>
                                    <strong><?php echo esc_html(number_format_i18n((int) $item->total)); ?><?php if (!empty($item->companions)) echo ' · ' . (int)$item->companions . ' met extra’s'; ?></strong>
                                    <meter aria-label="<?php echo esc_attr('Aandeel van ' . $item->source); ?>" min="0" max="<?php echo (int) $all; ?>" value="<?php echo (int) $item->total; ?>"></meter>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                <?php else : ?>
                    <p>Er zijn nog geen actieve aanmeldingen in deze periode. Zodra iemand zich aanmeldt, zie je hier via welke link dat gebeurde.</p>
                <?php endif; ?>
            </section>
        <section id="ma-registrations" aria-labelledby="ma-list-title">
            <h2 id="ma-list-title"><?php echo esc_html($source ? 'Bron ' . $source : $ranges[$range]); ?> <span>(<?php echo esc_html(number_format_i18n((int) $total)); ?>)</span></h2>
            <?php if ($source !== '') : ?>
                <a href="<?php echo esc_url(mauyi_interest_url($range)); ?>#ma-registrations">Alle bronnen tonen</a>
            <?php endif; ?>
            <?php if ($filter) : ?>
                <p>Keuze <b><?php echo esc_html(mauyi_launch_options()[$filter]['label']); ?></b> <a href="<?php echo esc_url(mauyi_interest_url($range,$source)); ?>#ma-launch">Alle keuzes tonen</a></p>
            <?php endif; ?>
            <?php if ($rows) : ?>
                <?php if (!$filter) : ?><div class="ma-preferences">
                    <span><b><?php echo (int)$single; ?></b> één flacon</span>
                    <span><b><?php echo (int)$duo; ?></b> duo</span>
                    <span><b><?php echo (int)$trio; ?></b> trio</span>
                    <span><b><?php echo (int)($total - $single - $duo - $trio); ?></b> zonder keuze</span>
                    <span><b><?php echo (int)$mixed; ?></b> met extra’s</span>
                </div><?php endif; ?>
                <p>Dit zijn de oorspronkelijke voorkeuren. Een aanmelding is geen bestelling.</p>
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
                                <td><?php echo esc_html(($choices[$item->pack ?? ''] ?? 'Geen keuze') . ($options[$item->extras ?? ''] ?? '')); ?></td>
                                <td><?php echo esc_html(wp_date('j M Y, H:i', strtotime($item->created_at . ' UTC'), $zone)); ?></td>
                            </tr>
                        <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
                <?php if ($pages > 1) : ?>
                    <nav class="ma-report-pages" aria-label="Bladeren door aanmeldingen">
                        <?php if ($page > 1) : ?><a href="<?php echo esc_url(mauyi_interest_url($range, $source, $page-1, $filter)); ?>#ma-registrations">Vorige pagina</a><?php endif; ?>
                        <span>Pagina <?php echo (int) $page; ?> van <?php echo (int) $pages; ?></span>
                        <?php if ($page < $pages) : ?><a href="<?php echo esc_url(mauyi_interest_url($range, $source, $page+1, $filter)); ?>#ma-registrations">Volgende pagina</a><?php endif; ?>
                    </nav>
                <?php endif; ?>
            <?php else : ?>
                <p>In deze periode staan er geen actieve adressen op de lijst.</p>
            <?php endif; ?>
        </section>
        </details>
    </div>
    <?php
}
