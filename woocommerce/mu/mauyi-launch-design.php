<?php
/** Plugin Name: MAUYI ontwerpen voor de Jelly-lancering */
defined('ABSPATH') || exit;

// Only local catalogue strings are rendered. No tracking pixels, recipient
// parameters, JavaScript, form or send action. Both drafts have an HTML button.
function mauyi_mail_escape($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function mauyi_campaign_pic($name, $alt, $width = 624) {
    $url = 'https://mauyi.nl/mail/jelly-01/'.$name.'.jpg';
    return '<img src="'.mauyi_mail_escape($url).'" alt="'.mauyi_mail_escape($alt).'" width="'.(int)$width.'" style="outline:none;text-decoration:none;display:block;width:100%;max-width:'.(int)$width.'px;height:auto;border:0;color:#142938;font:15px/1.45 Arial,sans-serif;background-color:#deeaf3">';
}

function mauyi_campaign_button($mail, $ink, $paper, $round, $full = false) {
    $size = $full ? '100%' : '292';
    $radius = $round ? '60px' : '2px';
    $url = mauyi_mail_escape($mail['link']);
    $label = mauyi_mail_escape($mail['cta']);
    $button = '<table role="presentation" width="'.$size.'" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:separate;width:100%;max-width:'.($full?'100%':'292px').'"><tr>';
    $button .= '<td align="center" bgcolor="'.$ink.'" style="mso-padding-alt:17px 10px;background-color:'.$ink.';border-radius:'.$radius.'">';
    return $button.'<a class="shop" href="'.$url.'" target="_blank" style="display:block;mso-padding-alt:0;font:600 16px/21px Arial,Helvetica,sans-serif;letter-spacing:-.25px;text-align:center;padding:17px 8px;text-decoration:none;color:'.$paper.';border-radius:'.$radius.'"><span style="color:'.$paper.'">'.$label.'</span></a></td></tr></table>';
}

function mauyi_launch_html($m) {
    $e = 'mauyi_mail_escape';
    $a = $m['variant'] === 'a';
    $ink = $a ? '#10263d' : '#361e13';
    $paper = $a ? '#e5eefc' : '#faf1e3';
    $kind = $m['kind'] ?? '';
    if ($kind==='keuze') { $ink='#193e37'; $paper='#e8f3e7'; }
    if ($kind==='mandje') { $ink='#1c253e'; $paper='#f3f0fc'; }
    if ($kind==='herhaal') { $ink='#54271d'; $paper='#fff1e0'; }
    $white = '#fffefa';
    $link = $e($m['link']);
    $hero = mauyi_campaign_pic($m['image'], $m['imageAlt']);
    $lines = $m['lines'];
    $hasExtra = count($lines) > 1;
    $detail = mauyi_campaign_pic($m['detail'],$m['detailAlt'],312);
    $left = $hasExtra
        ? ($m['detail']==='reinigingsmelk-gebruik' ? $detail : mauyi_campaign_pic('aanbrengen','Breng het serum dun aan',312))
        : mauyi_campaign_pic('gezicht','De heldere gel op je huid',312);
    $right = $hasExtra
        ? (count($lines) === 3 || $m['detail']==='dagcreme-textuur'
            ? mauyi_campaign_pic('dagcreme-textuur','De textuur van de dagcrème',312)
            : mauyi_campaign_pic('aanbrengen','Het serum na de reinigingsmelk',312))
        : ($m['key']==='single-none'
            ? mauyi_campaign_pic('gel','De textuur van de jelly',312)
            : mauyi_campaign_pic('in-de-hand','Het serum in de hand',312));
    $brand = 'https://mauyi.nl/mail/jelly-01/';
    $serif = "'MAUYI Serif','Times New Roman',Times,serif";
    $sans = "'MAUYI Sans',Arial,Helvetica,sans-serif";
    $imageLink = '<a href="'.$link.'" target="_blank" style="text-decoration:none;color:'.$ink.'">';
    $small = 'font:600 12px/1.45 '.$sans.';letter-spacing:1.55px;text-transform:uppercase';
    $h = $m['title'];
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
<meta name="supported-color-schemes" content="light only">
<title><?= $e($m['subject']) ?></title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<style>
:root{color-scheme:light only;supported-color-schemes:light}
body{margin:0!important;padding:0!important;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
table,td{mso-table-lspace:0pt;mso-table-rspace:0pt}table{border-collapse:collapse}
img{border:0;-ms-interpolation-mode:bicubic}a[x-apple-data-detectors]{text-decoration:none!important;color:inherit!important}
a:focus-visible{outline:3px solid #a85830;outline-offset:3px}.shop:hover{opacity:.88}
h1,h2,.pitch{text-wrap:balance}
@media screen and (min-width:631px){
  .title{font-size:88px!important}.title.long{font-size:73px!important}
  .tip{font-size:54px!important}.displayB{font-size:65px!important}
  .intro{padding:35px 40px 36px!important}.editorial{padding:34px 46px 39px!important}
  .logo{padding:27px 0 22px!important}.pitch{font-size:19px!important}
  .pair{padding:42px 38px!important}.box{padding:42px 44px 44px!important}
  .coverlogo{font-size:67px!important;padding:5% 3% 44%!important}
}
@media screen and (max-width:630px){
  .outer{padding:0!important}.mast{font-size:35px!important;letter-spacing:4px!important}
  .logo{padding:18px 0 15px!important}.intro{padding:25px 22px 26px!important}
  .title{font-size:58px!important;letter-spacing:-.9px!important}
  .long{font-size:47px!important}.pitch{font-size:16px!important;line-height:1.37!important;margin:13px auto 19px!important;max-width:320px!important}
  .caption{font-size:11px!important;letter-spacing:1.2px!important}.btn{padding:0 6px!important}
  .edition{padding:15px 20px!important}.pair{padding:28px 20px 34px!important}
  .tip{font-size:43px!important;letter-spacing:-.75px!important}
  .bodycopy{font-size:16px!important;line-height:1.45!important}.box{padding:32px 22px!important}
  .fine{padding:27px 22px 30px!important}.fine p,.fine a{font-size:13px!important}
  .shop{padding:15px 6px!important}.item{font-size:15px!important}
  .coverlogo{padding:5% 3% 53%!important;font-size:47px!important;letter-spacing:5px!important}.editorial{padding:23px 20px 25px!important}
  .displayB{font-size:44px!important;letter-spacing:-.75px!important}
}
@media screen and (max-width:374px){
  .title{font-size:49px!important}.long{font-size:40px!important}
  .displayB{font-size:38px!important}.tip{font-size:37px!important}
  .caption{font-size:10px!important;letter-spacing:.9px!important}
  .coverlogo{font-size:40px!important}.intro,.editorial{padding:20px 16px 21px!important}
  .pitch{font-size:15px!important}.box{padding:26px 17px!important}.shop{font-size:15px!important}
}
</style>
<!--[if !mso]><!-->
<style>
@font-face{font-family:"MAUYI Serif";font-weight:400;font-style:normal;src:url('<?= $brand ?>instrument-serif.woff2') format("woff2")}
@font-face{font-family:"MAUYI Sans";font-weight:400;font-style:normal;src:url('<?= $brand ?>dm-sans.woff2') format("woff2")}
</style>
<!--<![endif]-->
</head>
<body style="padding:0;margin:0;background:#f1f0eb;color:<?= $ink ?>;font-family:<?= $sans ?>">
<div aria-hidden="true" style="display:none;font-size:1px;color:#f1f0eb;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all"><?= $e($m['preheader']) . str_repeat('&#847;&zwnj;&nbsp;',34) ?></div>
<div role="article" aria-label="<?= $e($m['subject']) ?>" lang="nl">
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#f1f0eb"><tr>
<td align="center" class="outer" style="padding:24px 0">
<!--[if mso]><table role="presentation" border="0" cellpadding="0" cellspacing="0" width="624" align="center"><tr><td><![endif]-->
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" align="center" bgcolor="<?= $paper ?>" style="width:100%;max-width:624px;table-layout:fixed;background-color:<?= $paper ?>;color:<?= $ink ?>">
<?php if ($kind==='mandje') : ?>
<tr><td align="center" class="logo" style="padding:25px 20px 21px;background-color:<?= $ink ?>">
<a href="<?= $link ?>" class="mast" style="font:400 40px/1 'Times New Roman',serif;color:#fffefa;text-decoration:none;letter-spacing:6px" target="_blank">MAUYI</a>
</td></tr>
<tr><td class="intro" style="padding:26px 18px 30px">
<p class="caption" style="margin:0 0 15px;<?= $small ?>;color:<?= $ink ?>">Je winkelmand</p>
<h1 class="displayB" style="margin:0;color:<?= $ink ?>;font:400 40px/1.03 <?= $serif ?>;letter-spacing:-.9px"><?= $e($h[0]) ?> <em><?= $e($h[1]) ?></em></h1>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td valign="middle" width="37%" style="padding:24px 0"><?= $imageLink.mauyi_campaign_pic($m['image'],$m['imageAlt'],208) ?></a></td>
<td valign="middle" width="63%" class="bodycopy" style="padding:19px 0 19px 18px;color:<?= $ink ?>;font:400 17px/1.38 <?= $sans ?>"><?= $e($m['pitch']) ?></td>
</tr></table>
<?= mauyi_campaign_button($m,$ink,$white,true,true) ?>
<p style="color:<?= $ink ?>;margin:16px 0 0;font:400 14px/1.5 <?= $sans ?>"><?= $e($m['use']) ?></p>
</td></tr>
<?php elseif ($kind==='keuze' || $kind==='herhaal') : ?>
<tr><td align="center" class="logo" style="padding:24px 0 20px;border-bottom:1px solid <?= $ink ?>">
<a href="<?= $link ?>" target="_blank" class="mast" style="font:400 40px/1 'Times New Roman',serif;color:<?= $ink ?>;text-decoration:none;letter-spacing:6px">MAUYI</a>
</td></tr>
<?php if ($kind==='herhaal') : ?>
<tr><td><?= $imageLink.mauyi_campaign_pic('water','Een flacon Jelly Serum van 30 ml op het water') ?></a></td></tr>
<?php endif; ?>
<tr><td class="intro" align="center" style="padding:26px 16px 30px">
<p class="caption" style="margin:0 0 12px;<?= $small ?>;color:<?= $ink ?>"><?= $kind==='herhaal'?'Je eenmalige seintje':'Bewaard bij MAUYI' ?></p>
<h1 class="title" style="margin:0;color:<?= $ink ?>;font:400 48px/1 <?= $serif ?>;letter-spacing:-1.6px"><?= $e($h[0]) ?> <em><?= $e($h[1]) ?></em></h1>
<p class="pitch" style="margin:16px auto 23px;font:400 16px/1.43 <?= $sans ?>;max-width:380px;color:<?= $ink ?>"><?= $e($m['pitch']) ?></p>
<?= mauyi_campaign_button($m,$ink,$white,$kind==='keuze') ?>
</td></tr>
<?php if ($kind==='keuze') : ?>
<tr><td><?= $imageLink.$hero ?></a></td></tr>
<?php endif; ?>
<?php elseif ($a) : ?>
<tr><td style="padding:0 6%">
<table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0"><tr>
<td class="logo" align="center" style="padding:17px 0 15px;border-bottom:1px solid #8199ae">
<a class="mast" href="<?= $link ?>" target="_blank" style="font:400 43px/1 'Times New Roman',Times,serif;letter-spacing:6px;color:<?= $ink ?>;text-decoration:none">MAUYI</a>
</td></tr></table></td></tr>
<tr><td class="intro" align="center" style="padding:23px 15px 25px">
<p class="caption" style="margin:0 0 12px;<?= $small ?>;color:<?= $ink ?>"><?= $e($m['caption']) ?></p>
<h1 class="title<?= strlen($h[0])>10?' long':'' ?>" style="margin:0;font:400 <?= strlen($h[0])>10?'38':'48' ?>px/.99 <?= $serif ?>;letter-spacing:-1.6px;color:<?= $ink ?>"><?= $e($h[0]) ?> <em style="font-weight:400;margin-left:2px"><?= $e($h[1]) ?></em></h1>
<p class="pitch" style="margin:18px auto 24px;font:400 16px/1.4 <?= $sans ?>;max-width:382px;color:<?= $ink ?>"><?= $e($m['pitch']) ?></p>
<div class="btn"><?= mauyi_campaign_button($m,$ink,$white,true) ?></div>
</td></tr>
<tr><td style="font-size:0"><?= $imageLink.$hero ?></a></td></tr>
<?php else : ?>
<tr><td valign="top" class="cover" align="center" bgcolor="#65432c" background="<?= $brand ?>gezicht.jpg" style="background-color:#65432c;background-image:url('<?= $brand ?>gezicht.jpg');background-repeat:no-repeat;background-size:cover;background-position:center top;text-align:center">
<a class="coverlogo" href="<?= $link ?>" target="_blank" style="display:block;padding:5% 3% 44%;color:#fffdf6;text-decoration:none;font:400 40px/1 'Times New Roman',Times,serif;letter-spacing:7px;text-shadow:0 1px 9px #3a1c12">MAUYI</a>
</td></tr>
<tr><td class="editorial" align="left" style="padding:20px 15px 22px">
<p class="caption" style="margin:0 0 11px;<?= $small ?>;color:<?= $ink ?>"><?= $e($m['caption']) ?></p>
<h1 class="displayB" style="margin:0;font:400 37px/1 <?= $serif ?>;letter-spacing:-1.1px;color:<?= $ink ?>"><?= $e($m['tip'][0]) ?> <em style="font-weight:400;margin-left:2px"><?= $e($m['tip'][1]) ?></em></h1>
<p class="bodycopy" style="margin:14px 0 19px;font:400 18px/1.45 <?= $sans ?>;color:<?= $ink ?>"><?= $e($m['pitch']) ?></p>
<?= mauyi_campaign_button($m,$ink,$white,false,true) ?>
</td></tr>
<?php endif; ?>
<tr><td class="edition" align="center" bgcolor="<?= $ink ?>" style="font:400 14px/1.45 <?= $sans ?>;background-color:<?= $ink ?>;color:<?= $white ?>;padding:16px 25px">
Bezorging inbegrepen op één Nederlands adres
</td></tr>
<?php if ($kind==='mandje') : ?>
<?php elseif ($a) : ?>
<tr><td class="pair" align="center" bgcolor="<?= $white ?>" style="padding:27px 17px 30px;color:<?= $ink ?>">
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td width="49%" align="center" valign="middle"><?= $left ?></td>
<td width="2%" aria-hidden="true"></td>
<td width="49%" align="center" valign="middle"><?= $right ?></td>
</tr></table>
<h2 class="tip" style="font:400 37px/1.03 <?= $serif ?>;letter-spacing:-1px;margin:26px 0 15px;color:<?= $ink ?>"><?= $e($m['tip'][0]) ?> <em style="font-weight:400;margin-left:2px"><?= $e($m['tip'][1]) ?></em></h2>
<p class="bodycopy" style="margin:0 auto;max-width:415px;font:400 18px/1.47 <?= $sans ?>;color:<?= $ink ?>"><?= $e($m['use']) ?></p>
</td></tr>
<?php else : ?>
<tr><td class="pair" bgcolor="<?= $white ?>" style="padding:27px 17px 30px">
<?php if ($hasExtra && $lines[0]['quantity'] > 1) : ?>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td width="49%" style="padding-bottom:22px"><?= $left ?></td><td width="2%"></td><td width="49%" style="padding-bottom:22px"><?= $right ?></td>
</tr></table>
<?php endif; ?>
<h2 class="tip" style="font:400 37px/1.01 <?= $serif ?>;letter-spacing:-1px;margin:0 0 15px;color:<?= $ink ?>"><?= $e($kind==='herhaal'?$m['tip'][0]:$m['title'][0]) ?> <em style="font-weight:400;margin-left:2px"><?= $e($kind==='herhaal'?$m['tip'][1]:$m['title'][1]) ?></em></h2>
<p class="bodycopy" style="font:400 18px/1.47 <?= $sans ?>;margin:0;color:<?= $ink ?>"><?= $e($m['use']) ?></p>
</td></tr>
<tr><td style="font-size:0"><?= $imageLink.$hero ?></a></td></tr>
<?php endif; ?>
<tr><td class="box" bgcolor="<?= $paper ?>" style="padding:29px 17px 26px;color:<?= $ink ?>">
<h2 class="tip" style="text-align:<?= $a?'center':'left' ?>;font:400 37px/1.05 <?= $serif ?>;letter-spacing:-.75px;margin:0 0 23px;color:<?= $ink ?>"><?= $hasExtra ? 'In je set' : (count($lines) && $lines[0]['quantity']>1 ? 'Samen bestellen' : 'Jouw flacon') ?></h2>
<table role="table" aria-label="Producten en prijzen" width="100%" border="0" cellpadding="0" cellspacing="0" style="width:100%;color:<?= $ink ?>">
<?php foreach ($lines as $item) : ?>
<tr>
<th class="item" scope="row" align="left" style="vertical-align:middle;border-top:1px solid <?= $a?'#a0b6d2':'#c4b098' ?>;padding:15px 0;font:400 17px/1.35 <?= $sans ?>;color:<?= $ink ?>"><?= $item['quantity'] ?> × <?= $e($item['label']) ?> <span style="font-size:14px;white-space:nowrap">&nbsp;<?= $e($item['volume']) ?></span></th>
<td align="right" style="padding:15px 0 15px 6px;border-top:1px solid <?= $a?'#a0b6d2':'#c4b098' ?>;font:500 17px/1.35 <?= $sans ?>;color:<?= $ink ?>">€<?= $item['amount'] ?></td>
</tr>
<?php endforeach; ?>
<?php if ($m['saved']) : ?>
<tr><td colspan="2" style="font:400 14px/1.45 <?= $sans ?>;padding:0 0 17px;color:<?= $ink ?>">€<?= $m['saved'] ?> voordeliger dan alles los bestellen.</td></tr>
<?php endif; ?>
<tr>
<th scope="row" align="left" style="padding:15px 0 0;border-top:1px solid <?= $ink ?>;font:600 17px/1.35 <?= $sans ?>;color:<?= $ink ?>">Totaal incl. bezorging</th>
<td align="right" style="padding:15px 0 0;border-top:1px solid <?= $ink ?>;font:600 17px/1.35 <?= $sans ?>;color:<?= $ink ?>">€<?= $m['total'] ?></td>
</tr>
</table>
<p style="margin:14px 0 23px;font:400 15px/1.45 <?= $sans ?>;color:<?= $ink ?>"><?= $e($m['payment']) ?></p>
<?= mauyi_campaign_button($m,$ink,$white,$a,true) ?>
<?php if (!empty($m['secondary'])) : ?>
<p style="margin:21px 0 0;font:400 15px/1.5 <?= $sans ?>"><a style="color:<?= $ink ?>;text-decoration:underline" target="_blank" href="<?= $e($m['secondary']) ?>"><?= $e($m['secondary_label']) ?></a></p>
<?php endif; ?>
<p style="margin:20px auto 0;font:400 14px/1.5 <?= $sans ?>;color:<?= $ink ?>"><?= $e($m['inci']) ?> <a style="color:<?= $ink ?>;text-decoration:underline" href="https://mauyi.nl/ingredients#inci" target="_blank">Alle ingrediënten</a></p>
</td></tr>
<tr><td class="fine" align="center" bgcolor="<?= $ink ?>" style="padding:35px 36px 36px;font:400 14px/1.55 <?= $sans ?>;background-color:<?= $ink ?>;color:<?= $white ?>">
<img src="https://mauyi.nl/mail/jelly-01/maan.png" height="31" width="31" alt="" style="display:block;width:31px;height:31px;border:0;margin:0 auto">
<p style="margin:19px auto 0;max-width:366px;color:<?= $white ?>"><?= $e($m['consent']) ?></p>
<p style="margin:12px 0 15px;color:<?= $white ?>"><a style="color:<?= $white ?>;text-decoration:underline" href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a> &nbsp;·&nbsp; <a style="color:<?= $white ?>;text-decoration:underline" href="<?= $e($m['optout']) ?>">Afmelden</a> &nbsp;·&nbsp; <a style="color:<?= $white ?>;text-decoration:underline" href="https://mauyi.nl/privacy" target="_blank">Privacy</a></p>
<p style="margin:0;color:<?= $white ?>;font-size:13px"><?= $e($m['contact']) ?></p>
</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</div>
</body></html>
<?php
    return trim(ob_get_clean());
}
