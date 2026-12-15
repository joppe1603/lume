<?php
/** Plugin Name: MAUYI lanceringsbericht per productkeuze */
defined('ABSPATH') || exit;

// This module renders drafts only. It has no transport, scheduler or public routes.
// Always derive recipients from active, unique Jelly opt-ins when the merchant launches.
function mauyi_launch_options() {
    $out = [];
    foreach (MAUYI_JELLY_PACKS as $pack=>$terms) foreach (MAUYI_ADDONS as $extras=>$_) {
        $qty = $terms['quantity'];
        $base = $qty === 1 ? '1 serum' : $qty.' serums';
        $addition = ['none'=>'', 'milk'=>' + reinigingsmelk', 'cream'=>' + dagcrème', 'both'=>' + melk en crème'][$extras];
        $out[$pack.'-'.$extras] = ['pack'=>$pack, 'extras'=>$extras, 'label'=>$base.$addition];
    }
    return $out;
}
function mauyi_launch_segment($pack, $extras) {
    $key = ($pack ?: 'single').'-'.($extras ?: 'none');
    return isset(mauyi_launch_options()[$key]) ? $key : '';
}
// Two distinct creatives, the same offer, subject and preview line per selection.
// URLs contain a campaign and product code only. Never include a subscriber ID.
function mauyi_launch_message($key, $variant = 'a') {
    $choice = mauyi_launch_options()[$key] ?? null;
    if (!$choice || !in_array($variant, ['a','b'], true)) return null;
    $pack = $choice['pack'];
    $extra = $choice['extras'];
    $qty = MAUYI_JELLY_PACKS[$pack]['quantity'];
    $total = mauyi_basket_total($pack, $extra);
    $price = MAUYI_JELLY_PACKS[$pack]['unit'];
    $saved = MAUYI_PRODUCTS[MAUYI_JELLY_SKU]['base'] * $qty - $total;
    foreach (MAUYI_ADDONS[$extra] as $sku=>$_) $saved += MAUYI_PRODUCTS[$sku]['base'];
    $split = $total/2;
    $which = $extra === 'none' ? $pack : $extra;
    $args = [];
    if ($qty > 1) $args['set'] = $pack;
    if ($extra !== 'none') $args['extra'] = $extra;
    $args['via'] = 'lancering-'.$variant.'-'.$key;
    $link = 'https://mauyi.nl/products/jelly-serum?'.http_build_query($args);
    $subject = [
        'single'=>'Je kunt het Jelly Serum nu bestellen',
        'duo'=>'Jelly voor twee, met wie deel jij?',
        'trio'=>'Drie keer Jelly, €'.$price.' per flacon',
        'milk'=>'Je Jelly Serum en reinigingsmelk zijn er',
        'cream'=>'Je Jelly Serum en dagcrème zijn er',
        'both'=>'Je ochtendroutine van MAUYI is er',
    ][$which];
    $preheader = $choice['label'].' voor €'.$total.'. Bezorging in Nederland is inbegrepen.';
    $title = [
        'single'=>['Hallo,','Jelly.'],
        'duo'=>['Jelly voor','twee.'],
        'trio'=>['Drie keer','Jelly.'],
        'milk'=>['Melk &','Jelly.'],
        'cream'=>['Jelly &','crème.'],
        'both'=>['Goedemorgen,','Jelly.'],
    ][$which];
    $pitch = [
        'single'=>'Een lichte gel met hyaluronzuur voor onder je crème.',
        'duo'=>'Eén voor jou, één voor wie jij wilt. Ieder een eigen flacon voor €'.$price.'.',
        'trio'=>'Bestel samen voor €'.$price.' per flacon. Alle drie in één pakket.',
        'milk'=>'De melk spoel je af. De lichte gel mag blijven.',
        'cream'=>'Een dun laagje gel met hyaluronzuur, met daarover een zachte dagcrème.',
        'both'=>'Reinig je huid, verdeel de gel en sluit af met dagcrème. Drie stappen in één set.',
    ][$which];
    $caption = [
        'single'=>'Jelly Serum · 30 ml', 'duo'=>'Jelly Serum · 2 × 30 ml',
        'trio'=>'Jelly Serum · 3 × 30 ml', 'milk'=>'Jelly Serum + reinigingsmelk',
        'cream'=>'Jelly Serum + dagcrème', 'both'=>'Reinigingsmelk, serum en crème',
    ][$which];
    if ($qty > 1 && $extra !== 'none') {
        $pitch = $qty.' serums met '.['milk'=>'één reinigingsmelk','cream'=>'één dagcrème','both'=>'één reinigingsmelk en één dagcrème'][$extra].'.';
        $caption = $qty.' × Jelly Serum · 30 ml per flacon';
    }
    $headline = implode(' ', $title);
    $short = [
        'single'=>'Shop Jelly Serum','duo'=>'Shop het duo','trio'=>'Shop het trio',
        'milk'=>'Shop de set','cream'=>'Shop de set','both'=>'Shop de routine',
    ][$which];
    $cta = $short.' · €'.$total;
    $lines = [];
    foreach (mauyi_basket($pack,$extra) as $sku=>$line) {
        $label = [MAUYI_JELLY_SKU=>'Jelly Serum', 'MAU-MILK-190'=>'Reinigingsmelk', 'MAU-DAY-50'=>'Dagcrème'][$sku];
        $volume = MAUYI_PRODUCTS[$sku]['volume'];
        $amount = $line['quantity'] * $line['unit'];
        $quantity = $line['quantity'];
        $lines[] = compact('label','volume','amount','quantity');
    }
    $items = array_map(static fn($v)=>$v['quantity'].' × '.$v['label'].' ('.$v['volume'].')  €'.$v['amount'],$lines);
    $order = implode("\n",$items)."\nTotaal €".$total.', inclusief bezorging op één Nederlands adres.';
    if ($saved) $order .= ' Je bespaart €'.$saved.' ten opzichte van de losse producten.';
    $payment = 'Betaal in één keer of kies voor €'.$split.' bij je bestelling en €'.$split.' na levering.';
    $tip = [
        'single'=>['Een dun laagje','is genoeg.','Verdeel de gel met je vingertoppen over je schone gezicht. Wacht tot de gel niet meer nat aanvoelt en breng dan je crème aan.'],
        'duo'=>['Wie krijgt','de tweede?','Je kunt het duo samen bestellen. Eén van jullie rekent af en krijgt beide flacons thuis. Of houd de tweede dicht tot de eerste op is.'],
        'trio'=>['Jij en','nog twee.','Spreek af wie het pakket ontvangt. Diegene rekent alle drie de flacons af. Hoe jullie de kosten delen, bepalen jullie zelf.'],
        'milk'=>['Afspoelen','of laten zitten?','Masseer de melk in en spoel af met water. Dep je gezicht droog en verdeel een dun laagje Jelly Serum over je huid. De gel laat je zitten.'],
        'cream'=>['Wanneer kan de','crème erover?','Breng het serum dun aan op je schone gezicht. Voelt de gel niet meer nat aan? Dan kan de dagcrème erover. Gebruik overdag ook je eigen zonbescherming.'],
        'both'=>['Zo begin je','de ochtend.','Masseer de melk in en spoel af. Dep je gezicht droog. Verdeel het Jelly Serum dun en volg met de dagcrème. Eindig met je eigen zonbescherming.'],
    ][$which];
    $use = $tip[2];
    if ($variant === 'b') $headline = $tip[0].' '.$tip[1];
    $consent = 'Je vroeg ons je te mailen zodra het Jelly Serum er was. Dit is je enige lanceringsmail.';
    $contact = 'MAUYI van Clamz · Alphen aan den Rijn · KvK 42225744';
    $optout = 'mailto:hallo@mauyi.nl?subject=Afmelden%20Jelly%20Serum';
    $inci = 'Het Jelly Serum bevat onder meer alcohol, parfum en patchoeli-olie.';
    $image = $qty > 1 ? $pack : ['none'=>'jelly','milk'=>'milk','cream'=>'cream','both'=>'routine-set'][$extra];
    $imageAlt = [
        'jelly'=>'Het Jelly Serum in een laagje heldere gel', 'duo'=>'Twee flacons Jelly Serum',
        'trio'=>'Drie flacons Jelly Serum','routine-set'=>'Reinigingsmelk, Jelly Serum en dagcrème',
        'milk'=>'De reinigingsmelk en het Jelly Serum','cream'=>'De dagcrème en het Jelly Serum',
    ][$image];
    $detail = ['none'=>'druppel','milk'=>'reinigingsmelk-gebruik','cream'=>'dagcreme-textuur','both'=>'reinigingsmelk-gebruik'][$extra];
    $detailAlt = ['druppel'=>'Een druppel gel op een vingertop','reinigingsmelk-gebruik'=>'Een pompje reinigingsmelk','dagcreme-textuur'=>'De textuur van de dagcrème'][$detail];
    $text = implode("\n\n",[
        $headline, $pitch, $order, $cta."\n".$link, $payment,
        ($variant === 'a' ? $tip[0].' '.$tip[1] : implode(' ',$title))."\n".$use, $inci."\nhttps://mauyi.nl/ingredients#inci",
        $consent, "Vragen of afmelden? Mail hallo@mauyi.nl.\n".$contact."\nhttps://mauyi.nl/privacy",
    ]);
    $mail = compact('subject','headline','preheader','title','pitch','tip','use','order','lines','caption','payment','cta',
        'link','consent','contact','optout','inci','image','imageAlt','detail','detailAlt','text','total','saved','variant','key');
    $mail['html'] = mauyi_launch_html($mail);
    $mail['txt'] = $subject."\n\n".$text."\n";
    return $mail;
}

// Stable random assignment based only on the local registration ID. Never
// expose an identifier, hash or address in the campaign's storefront links.
function mauyi_draft_variant($id) {
    $bin = hash_hmac('sha256','jelly-serum-01:'.(int)$id,wp_salt('auth'),true);
    return ord($bin[0]) < 128 ? 'a' : 'b';
}

// Sandboxed local drafts share copy controls. Never expose a customer token.
function mauyi_preview_pane($preview,$slug,$name,$option,$show_subject=false) {
    ?>
<div class="ma-design">
        <h4><?= esc_html($name) ?></h4>
        <?php if ($show_subject) : ?>
        <p class="ma-card-subject"><?= esc_html($preview['subject']) ?></p>
        <p class="ma-card-preview"><?= esc_html($preview['preheader']) ?></p>
        <?php endif; ?>
        <iframe loading="lazy" referrerpolicy="no-referrer" sandbox="" title="<?= esc_attr('Voorbeeld '.$name.' · '.$option['label']) ?>"></iframe>
        <div class="ma-copy-actions">
            <textarea aria-label="HTML van het concept" hidden readonly id="ma-html-<?= esc_attr($slug) ?>"><?= esc_textarea($preview['html']) ?></textarea>
            <textarea aria-label="Platte tekst met onderwerp" hidden readonly id="ma-plain-<?= esc_attr($slug) ?>"><?= esc_textarea($preview['txt']) ?></textarea>
            <button class="button button-primary ma-draft-copy" type="button" aria-controls="ma-html-<?= esc_attr($slug) ?>">Kopieer HTML</button>
            <button class="button ma-draft-copy" type="button" aria-controls="ma-plain-<?= esc_attr($slug) ?>">Kopieer tekst</button>
            <a target="_blank" rel="noopener noreferrer" href="<?= esc_url($preview['link']) ?>">Open productkeuze</a>
            <span role="status"></span>
        </div>
    </div>

    <?php
}

function mauyi_launch_panel($groups,$filter,$range,$source) {
    $counts = [];
    foreach ((array)$groups as $g) {
        $key = mauyi_launch_segment($g->pack,$g->extras);
        if ($key) $counts[$key] = ($counts[$key] ?? 0)+(int)$g->amount;
    }
    ?>
    <section class="ma-flow ma-launch" aria-labelledby="ma-launch-title" id="ma-launch">
        <h2 id="ma-launch-title">Mailstudio · Jelly Serum</h2>
        <p>Elke combinatie heeft twee ontwerpen met hetzelfde onderwerp en dezelfde prijs. Open een keuze om ze te vergelijken. Zonder keuze geldt één serum. De telling volgt de gekozen bron en periode.</p>
        <p class="ma-launch-state"><b>Concepten.</b> Er staat geen verzending gepland. Wacht tot de kassa en levering werken. Gebruik per inschrijving één mail en controleer vlak voor verzending de actieve aanmeldingen en prijzen.</p>
        <form method="get" action="<?php echo esc_url(admin_url('admin.php').'#ma-launch'); ?>">
            <input type="hidden" name="page" value="mauyi-interest">
            <input type="hidden" name="periode" value="<?php echo (int)$range; ?>">
            <?php if ($source) : ?><input type="hidden" name="ingang" value="<?php echo esc_attr($source); ?>"><?php endif; ?>
            <label for="ma-group">Productkeuze</label>
            <select id="ma-group" name="keuze">
                <option value="">Alle combinaties (<?php echo array_sum($counts); ?>)</option>
                <?php foreach (mauyi_launch_options() as $key=>$option) : ?>
                    <option value="<?php echo esc_attr($key); ?>" <?php selected($filter,$key); ?>><?php echo esc_html($option['label'].' ('.($counts[$key] ?? 0).')'); ?></option>
                <?php endforeach; ?>
            </select>
            <button type="submit" class="button">Toon selectie</button>
            <a href="#ma-registrations">Naar aanmeldingen</a>
        </form>
        <div class="ma-drafts">
        <?php foreach (mauyi_launch_options() as $key=>$option) :
            if ($filter && $filter !== $key) continue;
            $mail = mauyi_launch_message($key); ?>
            <details class="ma-draft" <?php echo $key === $filter ? 'open' : ''; ?>>
                <summary><span><?php echo esc_html($option['label']); ?></span> · €<?php echo $mail['total']; ?> · <?php echo (int)($counts[$key] ?? 0); ?> actief</summary>
                <div class="ma-creative">
                    <p class="ma-subject">Onderwerp voor beide ontwerpen</p>
                    <h3><?php echo esc_html($mail['subject']); ?></h3>
                    <p><?php echo esc_html($mail['preheader']); ?></p>
                    <div class="ma-preview-grid">
                    <?php foreach (['a'=>'A · Product','b'=>'B · Gebruik'] as $variant=>$name) :
                        $preview = $variant === 'a' ? $mail : mauyi_launch_message($key,'b');
                        $slug = $key.'-'.$variant;
                        ?>
                        <?php mauyi_preview_pane($preview,$slug,$name,$option); ?>
                    <?php endforeach; ?>
                    </div>
                    <noscript><p>Schakel JavaScript in voor de visuele voorbeelden. Je kunt beide productlinks al openen.</p></noscript>
                </div>
            </details>
        <?php endforeach; ?>
        </div>
    </section>
    <?php
}
