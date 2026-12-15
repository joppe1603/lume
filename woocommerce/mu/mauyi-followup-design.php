<?php
/** Plugin Name: MAUYI eenmalige herinneringen */
defined('ABSPATH') || exit;

// This renderer works without customer records. A private opt-out URL is
// inserted only when preparing an actual requested reminder.
function mauyi_followup_types() {
    return ['keuze'=>'Bewaarde keuze','mandje'=>'Winkelmand','herhaal'=>'Opnieuw bestellen'];
}
function mauyi_followup_message($kind,$key,$token = '') {
    if (!isset(mauyi_followup_types()[$kind]) || !isset(mauyi_launch_options()[$key])) return null;
    if ($token !== '' && !preg_match('/^[a-f0-9]{52}$/D', $token)) return null;
    $m = mauyi_launch_message($key);
    $m['kind'] = $kind;
    $m['variant'] = $kind==='herhaal' ? 'b' : 'a';
    $m['link'] = str_replace('via=lancering-a-','via=mail-'.$kind.'-',$m['link']);
    $choice=mauyi_launch_options()[$key];
    $description=['single'=>'één flacon','duo'=>'twee flacons','trio'=>'drie flacons'][$choice['pack']].' Jelly Serum'
        .['none'=>'','milk'=>' met één reinigingsmelk','cream'=>' met één dagcrème','both'=>' met één reinigingsmelk en één dagcrème'][$choice['extras']];
    $singular = $key==='single-none';
    $noun = $singular ? 'serum' : 'set';
    $m['preheader'] = 'Je keuze voor €'.$m['total'].', inclusief bezorging in Nederland.';
    $m['optout'] = $token ? 'https://mauyi.nl/jelly/afmelden#mail-'.$token : 'mailto:hallo@mauyi.nl?subject=Afmelden%20herinnering';
    $m['title'] = [
        'keuze'=>['Voor','straks.'],
        'mandje'=>['Nog even','nadenken?'],
        'herhaal'=>['Bijna','op?'],
    ][$kind];
    $m['subject'] = [
        'keuze'=>'Hier is je bewaarde keuze van MAUYI',
        'mandje'=>$singular ? 'Nog even kijken naar je Jelly Serum?' : 'Nog even kijken naar je MAUYI-set?',
        'herhaal'=>'Hoeveel zit er nog in je flacon?',
    ][$kind];
    $m['pitch'] = [
        'keuze'=>'Gisteren koos je '.$description.'. Hier vind je alles terug.',
        'mandje'=>'Je had '.$description.' in je winkelmand.',
        'herhaal'=>'De vorige keer koos je '.$description.'. Wat heb je nu nodig?',
    ][$kind];
    $m['cta'] = [
        'keuze'=>'Bekijk mijn keuze',
        'mandje'=>'Verder met mijn '.$noun,
        'herhaal'=>'Opnieuw bestellen',
    ][$kind].' · €'.$m['total'];
    $m['consent'] = [
        'keuze'=>'Je vroeg MAUYI om je bewaarde keuze één keer te mailen.',
        'mandje'=>'Je vroeg MAUYI om één herinnering als je het afrekenen niet zou afronden.',
        'herhaal'=>'Je koos zelf voor dit eenmalige seintje na de bezorging.',
    ][$kind];
    $m['headline']=implode(' ',$m['title']);
    $m['secondary']='';
    if ($kind==='herhaal' || $kind==='mandje') {
        if (!$singular) {
            $m['secondary']='https://mauyi.nl/products/jelly-serum?via=mail-'.$kind.'-'.$key;
            $m['secondary_label']='Alleen een nieuwe flacon? Bekijk 30 ml voor €'.mauyi_basket_total('single','none').'.';
        }
    }
    if ($kind==='mandje') {
        $m['tip']=['Nog iets','aanpassen?', $choice['extras']!=='none' ? 'Heb je nog genoeg in huis? Je kunt de extra’s weglaten voordat je afrekent.' : ($singular ? 'Je kunt je keuze bekijken voordat je afrekent. Er is nog niets gereserveerd.' : 'Liever één flacon? Je kunt het aantal nog aanpassen voordat je afrekent.')];
    } elseif ($kind==='herhaal') {
        $m['tip']=['Tot de','laatste druppel.', 'Zit er nog genoeg in? Maak je flacon gerust eerst op. Je krijgt geen tweede herinnering en je hebt geen abonnement.'];
    }
    $m['use']=$m['tip'][2];
    $m['text']=implode("\n\n",array_filter([
        $m['headline'], $m['pitch'], $m['order'], $m['cta']."\n".$m['link'],
        $m['use'], $m['payment'],
        $m['secondary'] ? $m['secondary_label']."\n".$m['secondary'] : '',
        $m['inci']."\nhttps://mauyi.nl/ingredients#inci",
        $m['consent'], $token ? 'Afmelden via '.$m['optout'] : 'Afmelden via hallo@mauyi.nl',
        "Vragen? Mail hallo@mauyi.nl.\n".$m['contact']."\nhttps://mauyi.nl/privacy",
    ]));
    $m['txt']=$m['subject']."\n\n".$m['text']."\n";
    $m['html']=mauyi_launch_html($m);
    return $m;
}
