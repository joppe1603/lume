<?php
/** Plugin Name: MAUYI eenmalige herinneringen */
defined('ABSPATH') || exit;

function mauyi_followup_types() {
    return ['keuze'=>'Bewaarde keuze','mandje'=>'Winkelmand','herhaal'=>'Opnieuw bestellen'];
}

// A draft has no address or private credentials. Only the dispatcher inserts the
// one-time opt-out link. The catalogue and totals are shared with WooCommerce.
function mauyi_followup_message($kind,$key,$token = '') {
    if (!is_string($kind) || !is_string($key) || !is_string($token)
        || !isset(mauyi_followup_types()[$kind]) || !isset(mauyi_launch_options()[$key])) return null;
    if ($token !== '' && !preg_match('/^[a-f0-9]{52}$/D', $token)) return null;
    $m = mauyi_launch_message($key);
    $choice=mauyi_launch_options()[$key];
    $pack=$choice['pack'];
    $extra=$choice['extras'];
    $which = $extra==='none' ? $pack : $extra;
    $m['kind']=$kind;
    $m['variant']=$kind==='herhaal' ? 'b' : 'a';
    $m['link']=str_replace('via=lancering-a-', 'via=mail-'.$kind.'-', $m['link']);
    $m['optout']=$token ? 'https://mauyi.nl/jelly/afmelden#mail-'.$token : 'mailto:hallo@mauyi.nl?subject=Afmelden%20herinnering';
    $m['subject']=[
        'keuze'=>'Je bewaarde keuze bij MAUYI',
        'mandje'=>'Dit zat er in je winkelmand bij MAUYI',
        'herhaal'=>'Is je Jelly Serum bijna op?',
    ][$kind];
    $m['preheader']=[
        'keuze'=>($key==='single-none' ? 'Jelly Serum' : ucfirst($choice['label'])).'. Bekijk je keuze en het totaal inclusief bezorging.',
        'mandje'=>'Je kunt je keuze nog aanpassen voor je afrekent.',
        'herhaal'=>'Je vroeg om één seintje. Bekijk wat je de vorige keer bestelde.',
    ][$kind];
    $m['caption']=[
        'keuze'=>'Bewaard op jouw verzoek',
        'mandje'=>'Je winkelmand',
        'herhaal'=>'Je vorige bestelling',
    ][$kind];
    $m['title']=[
        'keuze'=>[
            'single'=>['Jouw','Jelly Serum.'], 'duo'=>['Twee','flacons.'], 'trio'=>['Drie','flacons.'],
            'milk'=>['Melk &','serum.'],'cream'=>['Serum &','crème.'],'both'=>['Je','ochtendset.'],
        ][$which],
        'mandje'=>['Dit koos','je.'],
        'herhaal'=>['Bijna','op?'],
    ][$kind];
    $m['headline']=implode(' ',$m['title']);
    $m['pitch']=[
        'keuze'=>[
            'single'=>'Breng de gel na het reinigen dun aan. Zodra de gel niet meer nat aanvoelt, kan je crème erover.',
            'duo'=>'Twee flacons gaan samen naar één adres. Houd de tweede dicht tot je hem nodig hebt.',
            'trio'=>'Bestel je samen? Spreek af wie het pakket met de drie flacons ontvangt.',
            'milk'=>'Masseer de melk in en spoel af. Dep je gezicht droog en breng het serum dun aan.',
            'cream'=>'Verdeel de gel dun over je gezicht. Voelt je huid niet meer nat aan? Dan kan de crème erover.',
            'both'=>'Spoel de reinigingsmelk af en dep je gezicht droog. Verdeel het serum dun en eindig met de dagcrème.',
        ][$which],
        'mandje'=>'Je kunt je keuze nog aanpassen. Er is niets gereserveerd.',
        'herhaal'=>$key==='single-none'
            ? 'Kijk even hoeveel er nog in je flacon zit. Heb je nog genoeg? Maak hem gerust eerst op.'
            : 'Kijk even wat er nog op je plank staat. Je kunt het aantal flacons en de extra’s aanpassen.',
    ][$kind];
    $m['cta']=[
        'keuze'=>'Bekijk mijn keuze',
        'mandje'=>'Verder met mijn keuze',
        'herhaal'=>$key==='single-none' ? 'Bekijk het serum opnieuw' : 'Bekijk mijn vorige set',
    ][$kind];
    $m['consent']=[
        'keuze'=>'Je vroeg ons één keer te mailen wat je had gekozen.',
        'mandje'=>'Je vroeg om één herinnering als je je bestelling niet afrondde.',
        'herhaal'=>'Je koos bij je bestelling voor één herinnering na bezorging.',
    ][$kind];
    $m['secondary']='';
    $m['use']=$m['pitch'];
    $m['tip']=['','',$m['use']];
    $m['delivery']='Inclusief btw en bezorging op één Nederlands adres.';
    $m['summary']=array_map(static fn($v)=>$v['quantity'].' × '.$v['label'].' · '.$v['volume'],$m['lines']);
    $m['order']=implode("\n",$m['summary'])."\nTotaal €".$m['total']."\n".$m['delivery'];
    $m['text']=implode("\n\n",[
        'MAUYI', $m['headline'],$m['pitch'],$m['order'],$m['cta']."\n".$m['link'],
        $m['payment'],$m['inci']."\nhttps://mauyi.nl/ingredients#inci",
        $m['consent'], $token ? 'Afmelden via '.$m['optout'] : 'Afmelden via hallo@mauyi.nl',
        "Vragen? Mail hallo@mauyi.nl.\n".$m['contact']."\nhttps://mauyi.nl/privacy",
    ]);
    $m['txt']=$m['subject']."\n\n".$m['text']."\n";
    $m['html']=mauyi_followup_html($m);
    return $m;
}

// Inline styles and table layout remain functional when the client strips CSS,
// web fonts or imagery. Only public, fixed image URLs, without recipient IDs.
function mauyi_followup_html($m) {
    $e='mauyi_mail_escape';
    $cart=$m['kind']==='mandje';
    $saved=$m['kind']==='keuze';
    $ink='#112d34';
    $paper=$cart?'#fffefa':($saved?'#eef4f3':'#f8f2e9');
    $faint='#415c60';
    $brand='https://mauyi.nl/mail/jelly-01/';
    $serif="'Mauyi Serif','Times New Roman',Times,serif";
    $sans="'Mauyi Sans',Arial,Helvetica,sans-serif";
    $heading=$m['title'];
    $align=$cart?'left':'center';
    $thumbs=['Jelly Serum'=>'bon-serum','Reinigingsmelk'=>'bon-melk','Dagcrème'=>'bon-creme'];
    ob_start();
?>
<!doctype html>
<html lang="nl" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,address=no,email=no,date=no">
<meta name="color-scheme" content="light only">
<title><?= $e($m['subject']) ?></title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<style>
:root{color-scheme:light only;supported-color-schemes:light}
body{margin:0!important;padding:0!important;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
table,td{mso-table-lspace:0pt;mso-table-rspace:0pt}
table{border-collapse:collapse}
img{border:0;-ms-interpolation-mode:bicubic}
a[x-apple-data-detectors]{text-decoration:none!important;color:inherit!important}
a:focus-visible{outline:3px solid #ac7234;outline-offset:3px}
.shop:hover{background:#234e55}
h1,p{text-wrap:pretty}
@media screen and (max-width:620px){
 .outside{padding:0!important}
 .inset{padding:22px 22px 25px!important}
 .logo{padding:17px 0!important;font-size:26px!important;letter-spacing:4px!important}
 .headline{font-size:48px!important}
 .copy{font-size:16px!important;margin:12px auto 18px!important}
 .note{font-size:14px!important}
 .fine{padding:21px 20px!important}
}
@media screen and (max-width:359px){
 .headline{font-size:40px!important}
 .inset{padding:19px 16px 21px!important}
 .copy,.item{font-size:15px!important}
 .thumb,.thumb img{width:39px!important}
 .volume{white-space:normal!important}
}
</style>
<!--[if !mso]><!-->
<style>
@font-face{font-family:'Mauyi Serif';font-weight:400;src:url('<?= $brand ?>instrument-serif.woff2') format('woff2')}
@font-face{font-family:'Mauyi Sans';font-weight:400;src:url('<?= $brand ?>dm-sans.woff2') format('woff2')}
</style>
<!--<![endif]-->
</head>
<body style="padding:0;margin:0;background:#f1f0eb;color:<?= $ink ?>;font-family:<?= $sans ?>">
<div aria-hidden="true" style="display:none;font-size:1px;color:#f1f0eb;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all"><?= $e($m['preheader']).str_repeat('&#847;&zwnj;&nbsp;',34) ?></div>
<div role="article" aria-label="<?= $e($m['subject']) ?>" lang="nl">
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#f1f0eb">
<tr><td align="center" class="outside" style="padding:24px 0">
<!--[if mso]><table role="presentation" border="0" cellpadding="0" cellspacing="0" width="576" align="center"><tr><td><![endif]-->
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" align="center" bgcolor="<?= $paper ?>" style="width:100%;max-width:576px;table-layout:fixed;background-color:<?= $paper ?>;color:<?= $ink ?>">
<tr><td align="center" class="logo" bgcolor="<?= $cart?$ink:$paper ?>" style="font:400 33px/1 'Times New Roman',Times,serif;letter-spacing:5px;padding:22px 0;color:<?= $cart?'#fffefa':$ink ?>">
<img src="<?= $brand ?>maan.png" width="21" height="21" alt="" style="border:0;width:21px;height:21px;vertical-align:1px">&nbsp;MAUYI
</td></tr>
<?php if ($saved) :
    $duo=$m['lines'][0]['quantity']>1;
    $image=$m['image'];
    if ($image==='routine-set') : ?>
<tr><td style="font-size:0"><?= mauyi_campaign_pic('routine-set','Reinigingsmelk, Jelly Serum en dagcrème',576) ?></td></tr>
<?php else : ?>
<tr><td><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
<tr>
<td width="50%" valign="top" style="font-size:0"><?= mauyi_campaign_pic($image,$m['imageAlt'],288) ?></td>
<td width="50%" valign="top" style="font-size:0"><?= mauyi_campaign_pic($duo?'gezicht':'gel',$duo?'Het serum op de huid':'De textuur van de gel',288) ?></td>
</tr></table></td></tr>
<?php endif; elseif (!$cart) : ?>
<tr><td style="font-size:0"><?= mauyi_campaign_pic('water','Een flacon MAUYI Jelly Serum op het water',576) ?></td></tr>
<?php endif; ?>
<tr><td class="inset" align="<?= $align ?>" style="padding:30px 42px 28px;color:<?= $ink ?>">
<p style="margin:0 0 11px;font:600 11px/1.45 <?= $sans ?>;color:<?= $faint ?>;letter-spacing:1.55px;text-transform:uppercase"><?= $e($m['caption']) ?></p>
<h1 class="headline" style="margin:0;color:<?= $ink ?>;font:400 60px/1.04 <?= $serif ?>;letter-spacing:-1px"><?= $e($heading[0]) ?> <em><?= $e($heading[1]) ?></em></h1>
<p class="copy" style="margin:14px <?= $cart?'0':'auto' ?> 24px;max-width:411px;color:<?= $ink ?>;font:400 17px/1.45 <?= $sans ?>"><?= $e($m['pitch']) ?></p>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="width:100%">
<?php foreach ($m['lines'] as $line) : ?>
<tr>
<?php if ($cart) : ?>
<td class="thumb" width="53" style="width:53px;padding:8px 0;border-top:1px solid #ced8d6">
<img src="<?= $brand.$thumbs[$line['label']] ?>.jpg" width="53" style="display:block;width:53px;height:auto;border:0" alt="">
</td>
<?php endif; ?>
<td class="item" align="left" style="padding:<?= $cart?'8px 4px 8px 12px':'10px 4px 10px 0' ?>;border-top:1px solid #ced8d6;color:<?= $ink ?>;font:500 16px/1.4 <?= $sans ?>"><?= (int)$line['quantity'] ?>&nbsp;×&nbsp;<?= $e($line['label']) ?></td>
<td class="volume" align="right" style="white-space:nowrap;border-top:1px solid #ced8d6;font:400 14px/1.4 <?= $sans ?>;color:<?= $faint ?>"><?= $e($line['volume']) ?><?= $line['quantity']>1?' per stuk':'' ?></td>
</tr>
<?php endforeach; ?>
<tr>
<td colspan="<?= $cart?2:1 ?>" style="padding:13px 0 7px;border-top:1px solid #9faeae;color:<?= $ink ?>;font:600 17px/1.3 <?= $sans ?>">Totaal</td>
<td align="right" style="padding:13px 0 7px;border-top:1px solid #9faeae;color:<?= $ink ?>;font:600 20px/1.3 <?= $sans ?>">€<?= (int)$m['total'] ?></td>
</tr></table>
<p class="note" style="margin:0 0 17px;color:<?= $faint ?>;font:400 14px/1.45 <?= $sans ?>;text-align:left"><?= $e($m['delivery']) ?></p>
<?= mauyi_campaign_button($m,$ink,'#fffefa',false,true) ?>
<p class="note" style="text-align:center;margin:12px auto 0;color:<?= $faint ?>;font:400 14px/1.45 <?= $sans ?>"><?= $e($m['payment']) ?></p>
</td></tr>
<tr><td class="fine" align="center" bgcolor="#ffffff" style="padding:24px 34px 26px;color:<?= $faint ?>;font:400 14px/1.5 <?= $sans ?>">
<p style="margin:0 auto 15px;max-width:392px"><?= $e($m['inci']) ?> <a style="color:<?= $ink ?>;text-decoration:underline" href="https://mauyi.nl/ingredients#inci">Ingrediënten van het serum</a></p>
<p style="margin:0 0 13px"><?= $e($m['consent']) ?></p>
<p style="margin:0 0 10px"><a style="color:<?= $ink ?>;text-decoration:underline" href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a> &nbsp;·&nbsp; <a style="color:<?= $ink ?>;text-decoration:underline" href="<?= $e($m['optout']) ?>">Afmelden</a> &nbsp;·&nbsp; <a style="color:<?= $ink ?>;text-decoration:underline" href="https://mauyi.nl/privacy">Privacy</a></p>
<p style="margin:0;font:400 13px/1.5 <?= $sans ?>"><?= $e($m['contact']) ?></p>
</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</div>
</body></html>
<?php
    return trim(ob_get_clean());
}
