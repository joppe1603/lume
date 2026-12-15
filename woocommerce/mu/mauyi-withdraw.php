<?php
/** Plugin Name: MAUYI Herroeping */
defined('ABSPATH') || exit;
function ma_withdraw_table(){
    global $wpdb;
    return $wpdb->prefix.'mauyi_herroeping';
}
add_action('init',static function(){
    if (get_option('ma_withdraw_schema')==='1' || !is_blog_installed()) return;
    global $wpdb;
    $table=ma_withdraw_table();
    require_once ABSPATH.'wp-admin/includes/upgrade.php';
    dbDelta("CREATE TABLE $table (
        reference char(19) NOT NULL,
        order_id bigint unsigned NOT NULL DEFAULT 0,
        received bigint unsigned NOT NULL,
        declaration text NOT NULL,
        state varchar(20) NOT NULL DEFAULT 'review',
        PRIMARY KEY  (reference),
        KEY order_state (order_id,state),
        KEY received (received)
    ) ".$wpdb->get_charset_collate().';');
    if($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s',$wpdb->esc_like($table)))===$table)
        update_option('ma_withdraw_schema','1',false);
});
function ma_withdraw_request($input){
    if (!is_array($input)||count($input)!==5) return false;
    $out=[];
    foreach(['name'=>100,'order'=>100,'email'=>254,'items'=>160,'key'=>32] as $k=>$max){
        $v=$input[$k]??null;
        if(!is_string($v)||mb_strlen($v)>$max||preg_match('/[\x00-\x1f\x7f]/u',$v))return false;
        $out[$k]=trim($v);
        if($k!=='items'&&$out[$k]==='')return false;
    }
    if(!is_email($out['email'])||!preg_match('/^[0-9a-f]{32}$/D',$out['key']))return false;
    $out['email']=strtolower($out['email']);
    return $out;
}
function ma_withdraw_limit(){
    return get_option('ma_withdraw_schema')==='1' && (wp_get_environment_type()==='production'
       || (defined('MAUYI_WITHDRAW_FIXTURE') && MAUYI_WITHDRAW_FIXTURE && in_array(PHP_SAPI,['cli','cli-server'],true)));
}
function ma_has_withdrawal($order_id){
    global $wpdb;
    if(get_option('ma_withdraw_schema')!=='1') return true;
    $t=ma_withdraw_table();
    $count=$wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM $t WHERE order_id=%d",(int)$order_id));
    return $count===null || $count===false || (int)$count>0;
}
function ma_withdraw_order($v){
    if(!preg_match('/^#?([1-9]\d{0,14})$/D',$v['order'],$m))return false;
    $order=wc_get_order((int)$m[1]);
    if($order&&$order->get_parent_id())$order=wc_get_order($order->get_parent_id());
    if(!$order||$order->get_type()!=='shop_order'||$order->get_meta('_mauyi_testorder')==='yes')return false;
    return hash_equals(strtolower(trim($order->get_billing_email())),$v['email'])?$order:false;
}
function ma_withdraw_date($time){
    return (new DateTimeImmutable('@'.$time))->setTimezone(new DateTimeZone('Europe/Amsterdam'))->format('d-m-Y H:i:s T');
}
function ma_withdraw_body($v,$ref,$time){
    return "MAUYI · Bevestiging van ontvangst van je herroeping\n".ma_withdraw_date($time)." (Nederlandse tijd) · ".$ref.
        "\n\nIk herroep mijn aankoop bij Clamz voor onderstaande bestelling of producten.\nNaam: ".$v['name'].
        "\nBestelling: ".$v['order']."\nProducten: ".($v['items']!==''?$v['items']:'Hele bestelling')."\nE-mail: ".$v['email'].
        "\n\nStuur de betreffende producten binnen 14 dagen na je melding terug naar Clamz, ".ma_legal_shop()['returnAddress'].", Nederland. Bewaar het verzendbewijs. Heb je het pakket nog niet of is iets mis met de levering? Neem dan contact op met ons.\n\nhttps://mauyi.nl/retourbeleid\n".ma_shop_line();
}
// A receipt is due even if sales were paused in the meantime. Only a verified
// order address can receive the transactional message. Duplicate POSTs never resend.
function ma_withdraw_mail($order,$ref,$body){
    if(!$order||!ma_withdraw_limit()||!mauyi_mail_transport_ready())return false;
    $subject='MAUYI · Herroeping ontvangen · '.$ref;
    $to=$order->get_billing_email();
    if(str_ends_with($to,'.invalid')&&wp_get_environment_type()==='production')return false;
    $GLOBALS['ma_receipt_proof']=hash('sha256',$to."\0".$subject."\0".$body);
    try{
       return wp_mail($to,$subject,$body,['Content-Type: text/plain; charset=UTF-8']);
    }catch(Throwable $e){return false;}
    finally{unset($GLOBALS['ma_receipt_proof']);}
}
function ma_is_withdraw_receipt($attrs){
    if(empty($GLOBALS['ma_receipt_proof'])||!is_string($attrs['to']??null)||!is_string($attrs['message']??null)
        ||!is_string($attrs['subject']??null)||!empty($attrs['attachments']))return false;
    return hash_equals($GLOBALS['ma_receipt_proof'],hash('sha256',$attrs['to']."\0".$attrs['subject']."\0".$attrs['message']));
}
function ma_withdraw_submit($request){
    global $wpdb;
    if(!ma_withdraw_limit())return new WP_Error('closed','Gebruik het contactadres van Clamz.',['status'=>503]);
    $v=ma_withdraw_request($request->get_json_params());
    if(!$v)return new WP_Error('input','Controleer de ingevulde velden.',['status'=>400]);
    $order=ma_withdraw_order($v);
    $oid=$order?(int)$order->get_id():0;
    $time=time();
    $t=ma_withdraw_table();
    // Include all fields in the proof. A guessed or re-used client key cannot expose another declaration.
    $ref='MA-'.strtoupper(substr(hash_hmac('sha256',wp_json_encode($v),wp_salt('auth')),0,16));
    $body=ma_withdraw_body($v,$ref,$time);
    $saved=$wpdb->query($wpdb->prepare("INSERT INTO $t (reference,order_id,received,declaration,state) VALUES (%s,%d,%d,%s,'review') ON DUPLICATE KEY UPDATE reference=reference",$ref,$oid,$time,$body));
    if($saved===false)return new WP_Error('save','Melding niet opgeslagen.',['status'=>503]);
    if($saved===1){
        try{
            if($order) {
                if(function_exists('mauyi_reminder_table') && get_option('mauyi_reminder_schema')==='1'){
                    $reminders=mauyi_reminder_table();
                    $wpdb->query($wpdb->prepare("UPDATE $reminders SET state='cancelled',email='',changed=%d WHERE order_id=%d AND state IN ('waiting','delivery','sending')",time(),$order->get_id()));
                }
                $order->add_order_note('Herroeping '.$ref.' ontvangen. Beoordeel levering, eventueel restbedrag en terugbetaling.',false);
                if(ma_withdraw_mail($order,$ref,$body))$wpdb->update($t,['state'=>'acknowledged'],['reference'=>$ref,'state'=>'review']);
            }
        }catch(Throwable $e){/* A stored declaration still has legal effect. Review stays visible. */}
    }
    $stored=$wpdb->get_row($wpdb->prepare("SELECT received,declaration FROM $t WHERE reference=%s",$ref));
    if(!$stored)return new WP_Error('read','Controleer de ontvangst bij Clamz.',['status'=>503]);
    // Never reveal if the order exists, or its stored name, delivery data, price or status.
    return ['ok'=>true,'reference'=>$ref,'stamp'=>ma_withdraw_date((int)$stored->received),'text'=>(string)$stored->declaration];
}
add_action('rest_api_init',static function(){
    register_rest_route('mauyi/v1','/withdraw',[
        'methods'=>'POST','permission_callback'=>'__return_true','callback'=>'ma_withdraw_submit'
    ]);
});
add_action('admin_menu',static function(){
    add_submenu_page('woocommerce','Herroepingen','Herroepingen','manage_woocommerce','mauyi-withdrawals','ma_withdraw_page');
});
add_action('admin_notices',static function(){
    if(!current_user_can('manage_woocommerce')||get_option('ma_withdraw_schema')!=='1')return;
    global $wpdb;
    $count=(int)$wpdb->get_var("SELECT COUNT(*) FROM ".ma_withdraw_table()." WHERE state IN ('review','acknowledged')");
    if(!$count)return;
    echo '<div class="notice notice-warning"><p>MAUYI · '.(int)$count.' openstaande herroepingen. <a href="'.esc_url(admin_url('admin.php?page=mauyi-withdrawals')).'">Controleer de meldingen</a></p></div>';
});
function ma_withdraw_page(){
    if(!current_user_can('manage_woocommerce'))return;
    global $wpdb;
    $table=ma_withdraw_table();
    $page=max(1,absint($_GET['pagina']??1));
    $rows=$wpdb->get_results($wpdb->prepare("SELECT * FROM $table WHERE state IN ('review','acknowledged') ORDER BY received ASC LIMIT 21 OFFSET %d",($page-1)*20));
    echo '<div class="wrap"><h1>Herroepingen</h1><p>Bevestig meldingen zonder e-mailbevestiging onmiddellijk. Controleer ook niet-gekoppelde verzoeken, stop verzending en betalingsverzoeken waar nodig en verwerk de terugbetaling. Sluiten verzendt en betaalt niets.</p>';
    foreach(array_slice($rows,0,20) as $row){
        echo '<section style="padding:20px;margin-bottom:12px;background:white"><h2>'.esc_html($row->reference).'</h2>';
        echo '<p>'.($row->state==='review'?'Controle en bevestiging nodig.':'Bevestiging aan maildienst aangeboden.').($row->order_id?' Bestelnummer '.(int)$row->order_id.'.':' Koppel de bestelling handmatig.').'</p>';
        echo '<p style="white-space:pre-wrap;overflow-wrap:anywhere">'.esc_html($row->declaration).'</p>';
        echo '<form method="post" action="'.esc_url(admin_url('admin-post.php')).'">';
        wp_nonce_field('ma_withdraw_done_'.$row->reference);
        echo '<input type="hidden" name="action" value="ma_withdraw_done"><input type="hidden" name="ref" value="'.esc_attr($row->reference).'"><label><input required type="checkbox" name="confirmed" value="yes"> Bevestiging en financiële afhandeling zijn gecontroleerd.</label> <button type="submit" class="button">Markeer afgehandeld</button></form></section>';
    }
    if($page>1)echo '<a href="'.esc_url(admin_url('admin.php?page=mauyi-withdrawals&pagina='.($page-1))).'">Vorige pagina</a> ';
    if(count($rows)>20)echo '<a href="'.esc_url(admin_url('admin.php?page=mauyi-withdrawals&pagina='.($page+1))).'">Volgende pagina</a>';
    if(!$rows)echo '<p>Geen openstaande meldingen.</p>';
    echo '</div>';
}
add_action('admin_post_ma_withdraw_done',static function(){
    if(!current_user_can('manage_woocommerce')||($_POST['confirmed']??'')!=='yes')wp_die('Geen toegang.','',['response'=>403]);
    $ref=$_POST['ref']??'';
    if(!is_string($ref)||!preg_match('/^MA-[0-9A-F]{16}$/D',$ref))wp_die('Onbekende melding.');
    check_admin_referer('ma_withdraw_done_'.$ref);
    global $wpdb;
    $wpdb->update(ma_withdraw_table(),['state'=>'closed'],['reference'=>$ref]);
    wp_safe_redirect(admin_url('admin.php?page=mauyi-withdrawals'));exit;
});
