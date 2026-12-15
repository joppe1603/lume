<?php
/** Test-store-only rendering of opt-in selection. Fixtures are rolled back before exit. */
if (!defined('WP_CLI') || !WP_CLI || !current_user_can('manage_woocommerce')) exit;
if (mauyi_is_open() || wp_get_environment_type()==='production' || get_option('mauyi_selfnamed_dispatch_enabled')==='yes') WP_CLI::error('Run on the test storefront only.');
global $wpdb;
$block = static function () {throw new RuntimeException('Unexpected mail or web request');};
add_filter('pre_wp_mail',$block,-999);
add_filter('pre_http_request',$block,-999);
remove_action('shutdown', '_wp_cron');
$t = $wpdb->prefix.'mauyi_interest';
$engine = $wpdb->get_row($wpdb->prepare("SHOW TABLE STATUS LIKE %s",$wpdb->esc_like($t)));
if (!$engine || $engine->Engine !== 'InnoDB') WP_CLI::error('InnoDB required');
$seed = 'instagram-voorbeeld-'.bin2hex(random_bytes(6));
$expected = ['single'=>52,'duo'=>94,'trio'=>132];
$extra_costs = ['none'=>0,'milk'=>26,'cream'=>36,'both'=>58];
$options = mauyi_launch_options();
if (count($options) !== 12 || mauyi_launch_segment('','') !== 'single-none') WP_CLI::error('Segments');
$check = static function ($ok,$hint) { if (!$ok) throw new RuntimeException($hint);};
$check(mauyi_launch_message('single-none','z')===null && mauyi_launch_message('bogus')===null,'Draft validation');
$check(mauyi_entry_source('lancering-a-foo-none')==='product' && mauyi_entry_source('lancering-a-duo-none-id')==='product','No unrecognised campaign values');
$groups=[];
foreach(range(1,100) as $id){
    $v=mauyi_draft_variant($id);
    $check(in_array($v,['a','b'],true) && $v===mauyi_draft_variant($id),'Stable allocation');
    $groups[$v]=true;
}
$check(count($groups)===2,'Assignment missing one group');
$check($wpdb->query('START TRANSACTION')!==false,'Transaction required');
try {
    foreach ($options as $key=>$option) {
        $email = $seed.'-'.$key.'@example.invalid';
        $row = ['email'=>$email,'source'=>$seed,'pack'=>$option['pack'],'extras'=>$option['extras'],'placement'=>'product','created_at'=>gmdate('Y-m-d H:i:s'),'cancel_hash'=>hash('sha256',random_bytes(26))];
        $check($wpdb->insert($t,$row)===1,'Test fixture');
    }
    foreach ($options as $key=>$option) {
        $pack = $option['pack'];
        $extras = $option['extras'];
        $mail = mauyi_launch_message($key);
        $second = mauyi_launch_message($key,'b');
        $check($mail['subject']===$second['subject'] && $mail['preheader']===$second['preheader'],'Comparable inbox');
        $check($mail['link']!==$second['link'] && $mail['total']===$second['total'],'Price and route');
        foreach ([$mail,$second] as $entry) {
            parse_str(parse_url($entry['link'],PHP_URL_QUERY),$campaign);
            $check($campaign['via'] === 'lancering-'.$entry['variant'].'-'.$key && mauyi_entry_source($campaign['via'])===$campaign['via'],'Campaign source');
            $check(str_contains($entry['txt'],$entry['link']) && str_contains($entry['html'],mauyi_mail_escape($entry['link'])),'Link');
            $check(!str_contains($entry['html'],'<script') && !str_contains($entry['html'],'<form') && strlen($entry['html'])<80000,'Email-safe draft');
            $check(substr_count($entry['html'],'class="shop"')===2 && str_contains($entry['html'],'Afmelden'),'CTA and opt-out');
        }
        $url = parse_url($mail['link']);
        parse_str($url['query'],$args);
        $total = $expected[$pack]+$extra_costs[$extras];
        $check($url['scheme']==='https' && $url['host']==='mauyi.nl' && $url['path']==='/products/jelly-serum','Landing page');
        $check(($args['set'] ?? 'single')===$pack && ($args['extra'] ?? 'none')===$extras && mauyi_entry_source($args['via'])===$args['via'],'Selection URL');
        $check(!str_contains($mail['link'],'@') && !str_contains($mail['text'],$seed) && $total === $mail['total'],'Total');
        $check(str_contains($mail['text'],'€'.$total),'Payment total');
        $drafts = [$mail,$second];
        foreach (array_keys(mauyi_followup_types()) as $kind) $drafts[] = mauyi_followup_message($kind,$key);
        foreach ($drafts as $draft) {
            $check($draft['payment'] === 'Je betaalt het hele bedrag in één keer.','Full payment');
            foreach (['html','txt'] as $format) {
                $body = html_entity_decode(strip_tags($draft[$format]),ENT_QUOTES | ENT_HTML5,'UTF-8');
                $check(str_contains($body,$draft['payment']) && !preg_match('/aanbetaling|helft|na levering|restbedrag|Billink/iu',$body),'Single payment in '.$format);
            }
        }
        $_GET=['periode'=>7,'ingang'=>$seed,'keuze'=>$key];
        ob_start();mauyi_interest_report();$html=ob_get_clean();
        $check(!str_contains($html,'notice-error') && substr_count($html,$seed.'-'.$key.'@example.invalid')===1 && substr_count($html,'@example.invalid')===1,'Exclusive registration');
        $check(substr_count($html,'class="ma-draft"')===1 && str_contains($html,esc_html($mail['subject'])) && str_contains($html,esc_url($mail['link'])),'Preview '.$key);
        $check(!str_contains($html,'cancel_hash'),'No private cancellation hashes');
        [$launch,$later]=explode('id="ma-followups"',$html,2);
        $check(substr_count($launch,'sandbox=""')===2 && substr_count($launch,'ma-draft-copy')===4 && str_contains($launch,esc_url($second['link'])),'Both previews and copy actions');
        $check(substr_count($later,'sandbox=""')===3 && substr_count($later,'ma-draft-copy')===6,'Three requested previews');
        foreach (array_keys(mauyi_followup_types()) as $kind) {
            $check(str_contains($later,'via=mail-'.$kind.'-'.$key),'Follow-up '.$key);
        }
    }
    $_GET=['periode'=>7,'ingang'=>$seed];
    ob_start();mauyi_interest_report();$html=ob_get_clean();
    $check(substr_count($html,'class="ma-draft"')===12 && substr_count($html,'@example.invalid')===12,'All filters');
}finally{
    $wpdb->query('ROLLBACK');
}
$check(!(int)$wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM $t WHERE source=%s",$seed)),'Fixture cleanup');
WP_CLI::success('12 unique opt-ins, 24 previews, amounts, routes and filters verified. Fixture transaction rolled back. No mail sent.');
