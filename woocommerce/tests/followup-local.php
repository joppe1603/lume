<?php
/** php -n woocommerce/tests/followup-local.php. Renderer only, no database, network or mail. */
if (PHP_SAPI!=='cli' || defined('ABSPATH')) exit(1);
define('ABSPATH',__DIR__.'/');
function add_action(...$ignored){}
function add_filter(...$ignored){}
$mu=dirname(__DIR__).'/mu/';
require $mu.'mauyi-packs.php';
require $mu.'mauyi-launch-design.php';
require $mu.'mauyi-launch.php';
require $mu.'mauyi-followup-design.php';

$checks=0;
function ma_followup_check($ok,$msg) {
    if (!$ok) throw new RuntimeException($msg);
    ++$GLOBALS['checks'];
}
foreach([['nieuw','single-none',''],['keuze','trio-bad',''],['mandje','single-none',"\r\n"],
         [false,'single-none',''],['keuze',[],''],['mandje','single-none',[]]] as $bad) {
    ma_followup_check(mauyi_followup_message(...$bad)===null,'Invalid message');
}
$token=str_repeat('1a',26);
$drafts=0;
foreach(mauyi_launch_options() as $key=>$option) {
    $expected=['single'=>52,'duo'=>94,'trio'=>132][$option['pack']]
              +['none'=>0,'milk'=>26,'cream'=>36,'both'=>58][$option['extras']];
    foreach(array_keys(mauyi_followup_types()) as $kind) {
        ++$drafts;
        $mail=mauyi_followup_message($kind,$key,$token);
        $draft=mauyi_followup_message($kind,$key);
        $html=$mail['html'];
        $context=$key.' '.$kind;
        ma_followup_check($mail['total']===$expected && $mail['key']===$key,$context.' price');
        ma_followup_check(substr_count($html,'class="shop"')===1 && substr_count($html,'href="'.mauyi_mail_escape($mail['link']).'"')===1,$context.' single CTA');
        ma_followup_check(!str_contains($draft['html'],'#mail-') && !str_contains($draft['txt'],'#mail-'),$context.' private draft');
        ma_followup_check(str_contains($html,'<html lang="nl"') && strlen($html)<80000,$context.' size and language');
        ma_followup_check(!preg_match('~<(script|form|iframe|object|video)\b|data:|onload=|onerror=~i',$html),$context.' mail-safe');
        foreach([$mail['txt'],$html] as $body) {
            $copy=html_entity_decode(strip_tags($body),ENT_QUOTES|ENT_HTML5,'UTF-8');
            ma_followup_check(substr_count($copy,'€')===1 && str_contains($copy,'€'.$expected),$context.' one price');
            ma_followup_check(substr_count($body,$token)===1 && str_contains($body,'#mail-'.$token),$context.' cancel token');
            ma_followup_check(str_contains($copy,$mail['consent']) && str_contains($copy,'Afmelden') && str_contains($copy,$mail['payment']),$context.' information');
            ma_followup_check(!preg_match('/aanbetaling|helft|na levering|restbedrag|Billink|lancering|wachtlijst|losse producten/iu',$copy),$context.' no unsupported offer');
            ma_followup_check($kind!=='mandje' || str_contains($copy,'niets gereserveerd'),$context.' no reservation');
            foreach ($mail['lines'] as $line) {
                ma_followup_check(str_contains(str_replace("\u{00a0}",' ',$copy),$line['quantity'].' × '.$line['label'])
                  && str_contains($copy,$line['volume']),$context.' exact line');
            }
        }
        preg_match_all('~<img src="([^"]+)"[^>]*>~i',$html,$images);
        ma_followup_check(count($images[1])>=2,$context.' visible product');
        foreach($images[1] as $i=>$url) {
            ma_followup_check((bool)preg_match('~^https://mauyi\.nl/mail/jelly-01/[\w-]+\.(jpg|png)$~D',$url)
                && file_exists(dirname(__DIR__,2).'/public'.parse_url($url,PHP_URL_PATH))
                && str_contains($images[0][$i],'alt=')
                && preg_match('~width="([0-9]+)"~',$images[0][$i],$width) && (int)$width[1]>=20,
                $context.' fixed image URL with existing file, non-pixel size and alt');
        }
    }
}
ma_followup_check($drafts===36,'Three occasions for each of the 12 offers');
echo "$drafts drafts and $checks checks passed. No external actions.\n";
