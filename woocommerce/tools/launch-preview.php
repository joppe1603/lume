<?php
/** Local launch copy for design checks. No database or email transport is used. */
if (PHP_SAPI !== 'cli' || defined('ABSPATH')) exit(1);
define('ABSPATH', __DIR__.'/');
function add_action(...$ignored) {}
function add_filter(...$ignored) {}
function ma_e($text) { return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
require dirname(__DIR__).'/mu/mauyi-packs.php';
require dirname(__DIR__).'/mu/mauyi-launch.php';
$out = [];
foreach (mauyi_launch_options() as $key=>$option) {
    $mail = mauyi_launch_message($key);
    $brand = 'https://mauyi.nl';
    $assets = $brand.'/jelly/';
    $image = $assets.$mail['image'].'.webp';
    ob_start();
    ?>
<!doctype html>
<html lang="nl"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">
<title><?php echo ma_e($mail['subject']); ?></title>
<style>@media (max-width:530px){.main{padding:25px 22px!important}.pad{padding:0!important}.headline{font-size:36px!important}.fine{padding:24px 23px!important}}</style>
</head>
<body style="padding:0;margin:0;color:#122831;background:#f1f5f6;font-family:Arial,Helvetica,sans-serif">
<div style="display:none;font-size:1px;color:#f1f5f6;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden"><?php echo ma_e($mail['preheader']); ?></div>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td align="center" class="pad" style="padding:26px 8px">
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff">
<tr><td align="center" style="padding:24px 0;font:32px Georgia,serif;letter-spacing:4px">
<a href="https://mauyi.nl" style="color:#122831;text-decoration:none"><img src="https://mauyi.nl/logo.png" height="24" width="24" alt="" style="vertical-align:-2px;border:0;margin-right:6px">MAUYI</a>
</td></tr>
<tr><td><a href="<?php echo ma_e($mail['link']); ?>" style="color:#122831">
<img width="600" src="<?php echo ma_e($image); ?>" alt="<?php echo ma_e('MAUYI · '.$option['label']); ?>" style="width:100%;height:auto;max-width:600px;display:block;border:0;background:#e6edef;font-size:15px"></a></td></tr>
<tr><td class="main" style="padding:38px 40px 30px">
<h1 class="headline" style="font:400 44px/1.1 Georgia,serif;letter-spacing:-1px;margin:0 0 21px;color:#122831"><?php echo ma_e($mail['headline']); ?></h1>
<p style="font:17px/1.58 Arial,sans-serif;margin:0 0 18px"><?php echo ma_e($mail['use']); ?></p>
<p style="font:17px/1.58 Arial,sans-serif;margin:0 0 18px"><?php echo ma_e($mail['order']); ?></p>
<p style="font:16px/1.55 Arial,sans-serif;margin:0 0 25px;color:#435c67"><?php echo ma_e($mail['payment']); ?></p>
<table role="presentation" border="0" width="100%" cellpadding="0" cellspacing="0"><tr><td bgcolor="#122831" align="center" style="border-radius:4px">
<a href="<?php echo ma_e($mail['link']); ?>" style="display:block;text-decoration:none;font:600 16px/1.45 Arial,sans-serif;color:#ffffff;padding:17px 12px"><?php echo ma_e($mail['cta']); ?></a></td></tr></table>
<p style="font:14px/1.55 Arial,sans-serif;margin:23px 0 0;color:#435c67">Het serum bevat alcohol, parfum en patchoeli-olie. <a style="color:#122831" href="https://mauyi.nl/ingredients#inci">Bekijk de ingrediënten</a>.</p>
</td></tr>
<tr><td class="fine" style="font:14px/1.55 Arial,sans-serif;color:#3e535c;background:#e9f1f5;padding:26px 40px">
<?php echo str_replace('hallo@mauyi.nl','<a style="color:#122831" href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>',ma_e($mail['consent'])); ?><br><br>
MAUYI · Clamz · Nederland &nbsp; <a style="color:#122831" href="https://mauyi.nl/privacy">Privacy</a>
</td></tr>
</table></td></tr></table></body></html>
    <?php
    $mail['html'] = trim(ob_get_clean());
    $mail['txt'] = $mail['subject']."\n\n".$mail['text']."\n\nHet serum bevat alcohol, parfum en patchoeli-olie.\nBekijk de ingrediënten op https://mauyi.nl/ingredients#inci\n\nMAUYI · Clamz · Nederland\nhttps://mauyi.nl/privacy\n";
    $out[$key] = $option + $mail;
}
echo json_encode($out, JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
