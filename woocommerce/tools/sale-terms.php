<?php
/** Build the durable copy from the rendered Next.js sales terms. Run from repository root after next build. */
if (PHP_SAPI!=='cli'||defined('ABSPATH'))exit(1);
$here=dirname(__DIR__);
$shop=json_decode(file_get_contents($here.'/mu/ma-shop.json'),true,512,JSON_THROW_ON_ERROR);
$html=file_get_contents(dirname($here).'/.next/server/app/voorwaarden.html');
$doc=new DOMDocument();
libxml_use_internal_errors(true);
$doc->loadHTML('<?xml encoding="UTF-8">'.$html,LIBXML_NONET);
$xp=new DOMXPath($doc);
$parts=[];
foreach($xp->query('//main//*[self::h1 or self::h2 or self::p or self::li]') as $node){
    $text=trim(preg_replace('/\s+/u',' ',$node->textContent));
    $text=str_replace('Nederland.KVK','Nederland. KVK',$text);
    if($node->nodeName==='li')$text='- '.$text;
    if($node->nodeName==='h2')$text="\n".$text;
    $parts[]=$text;
}
$text="MAUYI · Clamz · ".$shop['version']."\n".implode("\n\n",$parts)."\n\nOnline herroepen via https://mauyi.nl/herroepen\nPrivacyverklaring op https://mauyi.nl/privacy\nVoorwaarden voor achteraf betalen op https://www.billink.nl/gebruikersvoorwaarden\nPrivacy bij achteraf betalen op https://www.billink.nl/privacy-statement\nRetourinformatie op https://mauyi.nl/retourbeleid\n";
foreach([$shop['returnAddress'],$shop['location'],$shop['phone'],$shop['vat'],$shop['email'],$shop['owner'],'in één keer','iDEAL','Billink','na ontvangst','Modelformulier voor herroeping','Wettelijke garantie','€52','€26','14 dagen','30 dagen'] as $value){
    if(!$value||!str_contains($text,$value))throw new RuntimeException('Ontbrekend onderdeel in verkoopvoorwaarden.');
}
$folder=$here.'/mu/voorwaarden';
if(!is_dir($folder))mkdir($folder,0755,true);
$path=$folder.'/MAUYI-verkoopvoorwaarden-'.$shop['version'].'.txt';
if(file_exists($path)&&file_get_contents($path)!==$text)throw new RuntimeException('Gebruik een nieuw versienummer en bewaar de vorige voorwaarden.');
file_put_contents($path,$text);
file_put_contents(dirname($here).'/public/verkoopvoorwaarden.txt',$text);
echo count($parts)." blocks · ".strlen($text)." bytes · ".hash('sha256',$text).PHP_EOL;
