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
function mauyi_launch_message($key) {
    $choice = mauyi_launch_options()[$key] ?? null;
    if (!$choice) return null;
    $pack = $choice['pack'];
    $extra = $choice['extras'];
    $qty = MAUYI_JELLY_PACKS[$pack]['quantity'];
    $total = mauyi_basket_total($pack,$extra);
    $split = $total/2;
    $which = $extra === 'none' ? $pack : $extra;
    $action = $which === 'single' ? 'lancering' : 'lancering-'.$which;
    $args = [];
    if ($qty > 1) $args['set'] = $pack;
    if ($extra !== 'none') $args['extra'] = $extra;
    $args['via'] = $action;
    $link = 'https://mauyi.nl/products/jelly-serum?'.http_build_query($args);
    $serum = ($qty === 1 ? 'één flacon' : ($qty === 2 ? 'twee flacons' : 'drie flacons')).' Jelly Serum van 30 ml';
    $addition = ['none'=>'','milk'=>' en één reinigingsmelk van 190 ml','cream'=>' en één dagcrème van 50 ml',
        'both'=>', één reinigingsmelk van 190 ml en één dagcrème van 50 ml'][$extra];
    $subject = [
        'single'=>'Het MAUYI Jelly Serum is er',
        'duo'=>'Het Jelly Serum voor twee is er',
        'trio'=>'Het Jelly Serum voor drie is er',
        'milk'=>'Je Jelly Serum met reinigingsmelk is er',
        'cream'=>'Je Jelly Serum met dagcrème is er',
        'both'=>'Je ochtendroutine van MAUYI is er',
    ][$which];
    $headline = [
        'single'=>'Een lichte gel onder je crème',
        'duo'=>'Ieder een eigen flacon',
        'trio'=>'Drie flacons, één pakket',
        'milk'=>'Eerst de melk, dan de gel',
        'cream'=>'Serum eerst, crème erover',
        'both'=>'Van reiniging tot dagcrème',
    ][$which];
    $use = [
        'single'=>'Je kunt het Jelly Serum nu bestellen. Reinig je gezicht en verdeel een dun laagje gel met je vingertoppen. Gebruik daarna je eigen crème.',
        'duo'=>'Het duo is verkrijgbaar. Samen bestellen? Eén van jullie betaalt en ontvangt beide flacons. Dat komt neer op €47 per persoon.',
        'trio'=>'Het trio is verkrijgbaar. Bestel je met z’n drieën, dan betaalt ieder €44 per flacon. Eén van jullie rekent af en ontvangt het pakket.',
        'milk'=>'Je combinatie is verkrijgbaar. Masseer de reinigingsmelk zacht in, spoel af met water en dep je gezicht droog. Verdeel daarna een dun laagje Jelly Serum over je huid.',
        'cream'=>'Je combinatie is verkrijgbaar. Verdeel de gel dun over je gezicht. Zodra de gel niet meer nat aanvoelt, breng je de dagcrème aan.',
        'both'=>'Je complete set is verkrijgbaar. Spoel de reinigingsmelk af met water, dep je gezicht droog en breng het serum aan. Eindig met de dagcrème en je eigen zonbescherming.',
    ][$which];
    $order = 'Je krijgt '.$serum.$addition.' voor €'.$total.', inclusief bezorging op één Nederlands adres.';
    if ($extra === 'both') $order .= ' Het voordeel van €4 op de melk en de crème is al verrekend.';
    $payment = 'Betaal in één keer of kies voor €'.$split.' bij je bestelling en €'.$split.' na levering.';
    $cta = ($extra !== 'none' ? 'Bekijk je combinatie' : ($qty === 1 ? 'Bekijk het serum' : 'Bekijk het '.$pack)).' · €'.$total;
    $consent = 'Je vroeg MAUYI om één e-mail bij de lancering. Hiermee is je aanmelding afgerond. Vragen? Mail hallo@mauyi.nl.';
    $image = $which === 'both' && $qty === 1 ? 'routine-set' : ($qty > 1 ? $pack : ['single'=>'in-de-hand','milk'=>'reinigingsmelk-gebruik','cream'=>'dagcreme-textuur'][$which]);
    $preheader = $choice['label'].' voor €'.$total.' inclusief bezorging in Nederland.';
    $text = implode("\n\n",[$headline,$use,$order,$payment,$cta."\n".$link,$consent]);
    return compact('subject','headline','preheader','use','order','payment','cta','link','consent','image','text','total');
}

function mauyi_launch_panel($groups,$filter,$range,$source) {
    $counts = [];
    foreach ((array)$groups as $g) {
        $key = mauyi_launch_segment($g->pack,$g->extras);
        if ($key) $counts[$key] = ($counts[$key] ?? 0)+(int)$g->amount;
    }
    ?>
    <section class="ma-flow ma-launch" aria-labelledby="ma-launch-title" id="ma-launch">
        <h2 id="ma-launch-title">Eén lanceringsmail per aanmelding</h2>
        <p>Elke combinatie heeft een concept. De eerste aanmelding bepaalt de keuze. Bij geen selectie zie je het standaardbericht over één serum. De telling volgt de gekozen bron en periode.</p>
        <p class="ma-launch-state"><b>Alleen voorbeelden.</b> Er staat geen verzending gepland. Controleer vóór verzending de actuele inschrijvingen, prijzen en beschikbaarheid.</p>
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
                <div>
                    <p class="ma-subject">Onderwerp</p><h3><?php echo esc_html($mail['subject']); ?></h3>
                    <p><?php echo esc_html($mail['preheader']); ?></p>
                    <h4><?php echo esc_html($mail['headline']); ?></h4>
                    <?php foreach (['use','order','payment'] as $part) echo '<p>'.esc_html($mail[$part]).'</p>'; ?>
                    <p><a target="_blank" rel="noopener noreferrer" href="<?php echo esc_url($mail['link']); ?>"><?php echo esc_html($mail['cta']); ?></a></p>
                    <p><small><?php echo esc_html($mail['consent']); ?></small></p>
                    <label class="screen-reader-text" for="ma-plain-<?php echo esc_attr($key); ?>">Platte tekst met onderwerp</label>
                    <textarea hidden id="ma-plain-<?php echo esc_attr($key); ?>" readonly><?php echo esc_textarea($mail['subject']."\n\n".$mail['text']); ?></textarea>
                    <button class="button ma-draft-copy" type="button">Kopieer dit concept</button>
                    <span role="status"></span>
                </div>
            </details>
        <?php endforeach; ?>
        </div>
    </section>
    <?php
}
