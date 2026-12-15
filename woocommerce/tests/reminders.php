<?php
/** WP CLI, test-store only. Transactional, unique synthetic contacts, rollback. */
if (!defined('WP_CLI') || !WP_CLI || !current_user_can('manage_woocommerce')) exit;
if (mauyi_is_open() || wp_get_environment_type()==='production' || get_option('mauyi_selfnamed_dispatch_enabled')==='yes'
    || get_option('mauyi_reminders_enabled','no')==='yes' || mauyi_reminder_available()) WP_CLI::error('Run on an inactive test store only.');
global $wpdb;
$block=static function(){throw new RuntimeException('Unexpected network request, mail or scheduled job');};
add_filter('pre_wp_mail',$block,-999);
add_filter('pre_http_request',$block,-999);
add_filter('pre_as_schedule_single_action',$block,-999);
remove_action('shutdown','_wp_cron');
$t=mauyi_reminder_table();
$engine=$wpdb->get_row($wpdb->prepare("SHOW TABLE STATUS LIKE %s",$wpdb->esc_like($t)));
if (!$engine || $engine->Engine!=='InnoDB' || get_option('mauyi_reminder_schema')!=='1') WP_CLI::error('InnoDB/schema required.');
$check=static function($ok,$msg){if(!$ok)throw new RuntimeException($msg);};
$seed='queue-'.bin2hex(random_bytes(6));
$endpoint=static function($route,$body) {
    $request=new WP_REST_Request('POST','/mauyi/v1/'.$route);
    $request->set_header('Content-Type','application/json');
    $request->set_body(wp_json_encode($body));
    return rest_do_request($request)->get_status();
};
$check(!as_has_scheduled_action('mauyi_requested_reminder',null,'mauyi-mail'),'Existing reminder in test store');
$check($wpdb->query('START TRANSACTION')!==false,'Transaction');
$keys=[];
try {
    $check($endpoint('remember',['pack'=>'duo','extras'=>'both','email'=>$seed.'@example.invalid','consent'=>true])===409,'Requests disabled');
    $check($endpoint('stop',['token'=>'bad'])===400,'Bad token');
    $check(mauyi_entry_source('bewaard')==='bewaard','Saved source');
    foreach(mauyi_launch_options() as $key=>$option) {
        $email=$seed.'-'.$key.'@example.invalid';
        $pack=$option['pack'];$extras=$option['extras'];
        foreach(mauyi_followup_types() as $kind=>$_) {
            $m=mauyi_followup_message($kind,$key);
            parse_str(parse_url($m['link'],PHP_URL_QUERY),$args);
            $check($args['via']==='mail-'.$kind.'-'.$key && mauyi_entry_source($args['via'])===$args['via'],'Tag');
            $check(!str_contains($m['html'],'#mail-') && str_contains($m['html'],'Afmelden'),'Draft without private token');
        }
        $candidate=mauyi_reminder_candidate('keuze',$email,$pack,$extras,true,time());
        $cart=mauyi_reminder_candidate('mandje',$email,$pack,$extras,true,time());
        $keys[]=$candidate['mail_key'];
        $check(!mauyi_reminder_queue($candidate),'No queue while inactive');
        $check(mauyi_reminder_store($candidate)===true && mauyi_reminder_store($candidate)===null,'Insert and dedupe');
        $check(mauyi_reminder_store($cart)===true && mauyi_reminder_store($candidate)===null,'Priority');
        $check(!$wpdb->get_var($wpdb->prepare("SELECT job FROM $t WHERE job=%s",$candidate['job'])),'Prior job removed');
        $read=static function()use($wpdb,$t,$cart){return $wpdb->get_row($wpdb->prepare("SELECT * FROM $t WHERE job=%s",$cart['job']));};
        $check($read()->state==='waiting' && $read()->email===$email && (int)$read()->price_cents===100*mauyi_basket_total($pack,$extras),'Saved row');
        $check($endpoint('stop',['token'=>mauyi_reminder_token($candidate['job'])])===200 && $read()->state==='waiting','Expired token no effect');
        $token=mauyi_reminder_token($cart['job']);
        $check($endpoint('stop',['token'=>$token])===200 && $endpoint('stop',['token'=>$token])===200,'Idempotent stop');
        $check($read()->state==='cancelled' && $read()->email==='','Address cleared');
        $check(!mauyi_reminder_close($cart['job'],'waiting','sending'),'Cannot re-open');
    }
    $check(!as_has_scheduled_action('mauyi_requested_reminder',null,'mauyi-mail'),'No schedule');
    ob_start();mauyi_reminder_panel('duo-both');$panel=ob_get_clean();
    $check(!str_contains($panel,$seed) && str_contains($panel,'Verzending staat uit') && str_contains($panel,'Afgemeld') && substr_count($panel,'sandbox=""')===3,'Status without contacts');
} finally { $wpdb->query('ROLLBACK'); }
foreach($keys as $key)$check(!$wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM $t WHERE mail_key=%s",$key)),'Cleanup');
WP_CLI::success('36 drafts, 12 saved/cart pairs, exclusive slots, stop, inactive shop, source tags, no scheduled mail, all fixtures rolled back.');
