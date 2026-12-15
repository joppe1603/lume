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
        $url = parse_url($mail['link']);
        parse_str($url['query'],$args);
        $total = $expected[$pack]+$extra_costs[$extras];
        $check($url['scheme']==='https' && $url['host']==='mauyi.nl' && $url['path']==='/products/jelly-serum','Landing page');
        $check(($args['set'] ?? 'single')===$pack && ($args['extra'] ?? 'none')===$extras && mauyi_entry_source($args['via'])===$args['via'],'Selection URL');
        $check(!str_contains($mail['link'],'@') && !str_contains($mail['text'],$seed) && $total === $mail['total'],'Total');
        $check(str_contains($mail['text'],'€'.$total) && str_contains($mail['payment'],'€'.($total/2).' na levering'),'Payment terms');
        $_GET=['periode'=>7,'ingang'=>$seed,'keuze'=>$key];
        ob_start();mauyi_interest_report();$html=ob_get_clean();
        $check(!str_contains($html,'notice-error') && substr_count($html,$seed.'-'.$key.'@example.invalid')===1 && substr_count($html,'@example.invalid')===1,'Exclusive registration');
        $check(substr_count($html,'class="ma-draft"')===1 && str_contains($html,esc_html($mail['subject'])) && str_contains($html,esc_url($mail['link'])),'Preview '.$key);
        $check(!str_contains($html,'cancel_hash'),'No private cancellation hashes');
    }
    $_GET=['periode'=>7,'ingang'=>$seed];
    ob_start();mauyi_interest_report();$html=ob_get_clean();
    $check(substr_count($html,'class="ma-draft"')===12 && substr_count($html,'@example.invalid')===12,'All filters');
}finally{
    $wpdb->query('ROLLBACK');
}
$check(!(int)$wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM $t WHERE source=%s",$seed)),'Fixture cleanup');
WP_CLI::success('12 unique opt-ins, 12 previews, amounts, routes and filters verified. Fixture transaction rolled back. No mail sent.');
