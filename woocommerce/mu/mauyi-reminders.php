<?php
/** Plugin Name: MAUYI persoonlijke herinnering op verzoek */
defined('ABSPATH') || exit;

// This capability is independent of launch consent. Off by default. Rendering
// drafts, opening the admin page and merely entering an address never enqueue.
const MAUYI_REMINDER_REV = 'jelly-2026-12-15.1';
function mauyi_reminder_available() {
    return mauyi_is_open() && get_option('mauyi_reminders_enabled','no')==='yes'
        && get_option('mauyi_reminder_schema')==='1'
        && function_exists('mauyi_public_offers')
        && function_exists('as_schedule_single_action') && function_exists('mauyi_followup_message')
        && function_exists('mauyi_mail_transport_ready') && mauyi_mail_transport_ready();
}
// A purchasable single bottle cannot stand in for the selected quantity and extras.
// Consult the same gate as the storefront at scheduling and both dispatch checks.
function mauyi_reminder_offer_open($pack,$extras) {
    if (!mauyi_basket($pack,$extras) || !function_exists('mauyi_public_offers')) return false;
    try {
        $offers=mauyi_public_offers();
        return is_array($offers) && ($offers[$pack.'-'.$extras] ?? false)===true;
    } catch (Throwable $unavailable) {
        return false;
    }
}
function mauyi_reminder_table() {
    global $wpdb;
    return $wpdb->prefix.'mauyi_reminder';
}
add_action('init',static function () {
    if (!is_blog_installed() || get_option('mauyi_reminder_schema')==='1') return;
    global $wpdb;
    require_once ABSPATH.'wp-admin/includes/upgrade.php';
    $table=mauyi_reminder_table();
    dbDelta("CREATE TABLE $table (
        mail_key char(64) NOT NULL,
        job char(32) NOT NULL,
        stop_hash char(64) NOT NULL,
        email varchar(254) NOT NULL,
        kind varchar(12) NOT NULL,
        pack varchar(8) NOT NULL,
        extras varchar(8) NOT NULL,
        price_cents int unsigned NOT NULL,
        order_id bigint unsigned NOT NULL DEFAULT 0,
        consent_version varchar(32) NOT NULL,
        consent_at bigint unsigned NOT NULL,
        created_at bigint unsigned NOT NULL,
        due bigint unsigned NOT NULL,
        state varchar(16) NOT NULL,
        changed bigint unsigned NOT NULL,
        PRIMARY KEY  (mail_key),
        UNIQUE KEY job (job),
        UNIQUE KEY stop_hash (stop_hash),
        KEY state_time (state,changed)
    ) ".$wpdb->get_charset_collate().';');
    $columns=$wpdb->get_col("SHOW COLUMNS FROM $table");
    if (count($columns)===15 && in_array('consent_at',$columns,true) && in_array('stop_hash',$columns,true)) update_option('mauyi_reminder_schema','1',false);
});
function mauyi_reminder_key($email) {
    return hash_hmac('sha256','jelly-contact:'.strtolower(trim($email)),wp_salt('auth'));
}
function mauyi_reminder_token($job) {
    return substr(hash_hmac('sha256','jelly-stop:'.$job,wp_salt('secure_auth')),0,52);
}
function mauyi_reminder_due($kind,$now,$weeks=0) {
    if (!isset(mauyi_followup_types()[$kind])) return 0;
    $local=(new DateTimeImmutable('@'.$now))->setTimezone(new DateTimeZone('Europe/Amsterdam'));
    if ($kind==='herhaal') {
        if (!in_array($weeks,[6,8,12],true)) return 0;
        $local=$local->modify('+'.$weeks.' weeks')->setTime(10,0);
    } elseif ($kind==='keuze') {
        $local=$local->modify('+1 day')->setTime(11,0);
    } else {
        $local=$local->setTimestamp($now+3*HOUR_IN_SECONDS);
    }
    $hour=(int)$local->format('G');
    if ($hour>=21) $local=$local->modify('+1 day')->setTime(9,0);
    elseif ($hour<9) $local=$local->setTime(9,0);
    return $local->getTimestamp();
}
function mauyi_reminder_candidate($kind,$email,$pack,$extras,$consent,$now,$order_id=0,$weeks=0,$consent_at=0) {
    if ($consent!==true || !is_string($email) || !is_string($kind) || !mauyi_basket($pack,$extras)) return null;
    $email=strtolower(trim($email));
    if (!is_email($email) || strlen($email)>254) return null;
    if (($kind==='herhaal') !== ($order_id>0)) return null;
    $due=mauyi_reminder_due($kind,$now,$weeks);
    if (!$due || $due<=$now || $consent_at>$now) return null;
    $job=bin2hex(random_bytes(16));
    return [
        'job'=>$job,'mail_key'=>mauyi_reminder_key($email),'stop_hash'=>hash('sha256',mauyi_reminder_token($job)),
        'email'=>$email,'kind'=>$kind,'pack'=>$pack,'extras'=>$extras,'order_id'=>(int)$order_id,
        'price_cents'=>100*mauyi_basket_total($pack,$extras),'state'=>'waiting','due'=>$due,
        'consent_version'=>MAUYI_REMINDER_REV,'consent_at'=>$consent_at ?: $now,'created_at'=>$now,'changed'=>$now,
    ];
}

// One slot per address. An explicit cart request supersedes a saved product,
// never vice versa. A new delivered order can supersede an old completed request.
function mauyi_reminder_replace($old,$next) {
    if (!$old || $old->state==='sending') return false;
    if ($next['kind']==='herhaal') {
        return $old->kind!=='herhaal' || ((int)$old->order_id!==$next['order_id'] && $next['consent_at']>(int)$old->consent_at);
    }
    if ($old->state==='delivery') return false;
    if ($old->state==='waiting') return $old->kind==='keuze' && $next['kind']==='mandje';
    if ($old->state==='uncertain') return false;
    return (int)$old->changed <= $next['created_at']-7*DAY_IN_SECONDS;
}
function mauyi_reminder_store($row) {
    global $wpdb;
    $t=mauyi_reminder_table();
    $previous=$wpdb->get_row($wpdb->prepare("SELECT job,state,kind,order_id,consent_at,changed FROM $t WHERE mail_key=%s",$row['mail_key']));
    if ($wpdb->last_error) return false;
    if (!$previous) return $wpdb->insert($t,$row)===1;
    if (!mauyi_reminder_replace($previous,$row)) return null;
    $where=['mail_key'=>$row['mail_key'],'job'=>$previous->job,'state'=>$previous->state];
    $result=$wpdb->update($t,$row,$where);
    return $result===1 ? true : ($result===false ? false : null);
}
function mauyi_reminder_close($job,$from,$to) {
    global $wpdb;
    return $wpdb->update(mauyi_reminder_table(),['email'=>'','state'=>$to,'changed'=>time()],['job'=>$job,'state'=>$from])===1;
}
function mauyi_reminder_cancel($token) {
    global $wpdb;
    if (!is_string($token) || !preg_match('/^[a-f0-9]{52}$/D',$token)) return false;
    $t=mauyi_reminder_table();
    // Idempotent, including on repeated actions by the receiving mailbox.
    return $wpdb->query($wpdb->prepare("UPDATE $t SET state='cancelled',email='',changed=%d WHERE stop_hash=%s AND state IN ('waiting','sending','delivery')",time(),hash('sha256',$token)))!==false;
}
function mauyi_reminder_queue($row) {
    if (!mauyi_reminder_available() || !$row || str_ends_with($row['email'],'.invalid')
        || !mauyi_reminder_offer_open($row['pack'],$row['extras'])) return false;
    $result=mauyi_reminder_store($row);
    if ($result===false) return false;
    // Do not disclose whether someone else had already requested a message.
    if ($result===null) return mauyi_reminder_token($row['job']);
    try {
        $action=as_schedule_single_action($row['due'],'mauyi_requested_reminder',[$row['job']],'mauyi-mail',true);
        if (!$action) throw new RuntimeException('No scheduled action');
    } catch (Throwable $e) {
        mauyi_reminder_close($row['job'],'waiting','blocked');
        return false;
    }
    return mauyi_reminder_token($row['job']);
}

// Cancel early on a new order. At dispatch, also query WooCommerce so a missed
// hook, another tab, or a later refund cannot produce a stale cart message.
function mauyi_reminder_purchase($order) {
    global $wpdb;
    if (!($order instanceof WC_Order) || $order->get_parent_id() || $order->get_type()!=='shop_order'
        || $order->get_meta('_mauyi_testorder')==='yes' || !mauyi_is_open()) return;
    $email=$order->get_billing_email();
    if (!is_email($email)) return;
    $t=mauyi_reminder_table();
    $wpdb->query($wpdb->prepare("UPDATE $t SET state='purchased', email='',changed=%d WHERE mail_key=%s AND state IN ('waiting','sending','delivery') AND order_id<>%d",time(),mauyi_reminder_key($email),$order->get_id()));
}
add_action('woocommerce_checkout_order_created','mauyi_reminder_purchase',30);
add_action('woocommerce_store_api_checkout_order_processed','mauyi_reminder_purchase',30);
add_action('woocommerce_payment_complete',static function ($id) {
    $order=wc_get_order($id);
    if ($order && $order->get_parent_id()) $order=wc_get_order($order->get_parent_id());
    if ($order) mauyi_reminder_purchase($order);
}, 30);

function mauyi_reminder_eligible($r,$now) {
    if (!$r || !in_array($r->state,['waiting','sending'],true) || $r->consent_version!==MAUYI_REMINDER_REV
        || (int)$r->consent_at<=0 || (int)$r->consent_at>(int)$r->created_at || (int)$r->created_at>=(int)$r->due
        || !is_email($r->email) || str_ends_with($r->email,'.invalid')
        || !hash_equals($r->stop_hash,hash('sha256',mauyi_reminder_token($r->job)))
        || (int)$r->due>$now || (int)$r->due+12*HOUR_IN_SECONDS<$now
        || !isset(mauyi_followup_types()[$r->kind]) || !mauyi_basket($r->pack,$r->extras)
        || !hash_equals($r->mail_key,mauyi_reminder_key($r->email))
        || (int)$r->price_cents!==100*mauyi_basket_total($r->pack,$r->extras)) return false;
    $hour=(int)wp_date('G',$now,new DateTimeZone('Europe/Amsterdam'));
    return $hour>=9 && $hour<21;
}
function mauyi_reminder_current($r,$now) {
    global $wpdb;
    if (!mauyi_reminder_available() || !mauyi_reminder_eligible($r,$now)
        || !mauyi_reminder_offer_open($r->pack,$r->extras)) return false;
    if ($r->kind==='herhaal') {
        if (function_exists('ma_has_withdrawal') && ma_has_withdrawal((int)$r->order_id)) return false;
        $order=mauyi_fulfilment_order((int)$r->order_id);
        if (!$order || $order->get_id()!==(int)$r->order_id || $order->get_meta('_mauyi_testorder')==='yes'
            || $order->get_meta('_mauyi_refill_rev')!==MAUYI_REMINDER_REV
            || $order->get_meta('_mauyi_refill_job')!==$r->job || (int)$order->get_meta('_mauyi_refill_consent')!==(int)$r->consent_at
            || !in_array((int)$order->get_meta('_mauyi_refill_weeks'),[6,8,12],true)
            || !hash_equals($r->mail_key,mauyi_reminder_key($order->get_billing_email()))
            || $order->get_meta('_mauyi_pack')!==$r->pack || ($order->get_meta('_mauyi_extras') ?: 'none')!==$r->extras
            || !mauyi_fulfilment_paid($order) || (float)$order->get_total_refunded()>0
            || mauyi_collected_cents($order)<(int)round(100*(float)$order->get_total())) return false;
        $delivery=$wpdb->get_var($wpdb->prepare('SELECT state FROM '.mauyi_jobs_table().' WHERE order_id=%d AND rehearsal=0',$r->order_id));
        if ($wpdb->last_error || $delivery!=='delivered') return false;
    } elseif ($r->order_id) return false;

    // Include pending / on-hold orders to avoid asking for another payment.
    $orders=wc_get_orders([
        'type'=>'shop_order','parent'=>0,'billing_email'=>$r->email,
        'date_created'=>'>='.(int)$r->consent_at,'status'=>array_unique(array_merge(array_keys(wc_get_order_statuses()),['wc-partially-paid'])),
        'limit'=>2,'return'=>'ids','exclude'=>$r->order_id ? [(int)$r->order_id] : [],
    ]);
    if ($wpdb->last_error || !is_array($orders) || $orders) return false;
    foreach (mauyi_basket($r->pack,$r->extras) as $sku=>$_) {
        $p=wc_get_product(wc_get_product_id_by_sku($sku));
        if (!$p || $p->get_status()!=='publish' || !$p->is_in_stock() || !mauyi_supplier_product($p)) return false;
    }
    return true;
}
function mauyi_reminder_send($job) {
    mauyi_reminder_dispatch($job,time());
}
function mauyi_reminder_dispatch($job,$now) {
    global $wpdb;
    if (!is_string($job) || !preg_match('/^[a-f0-9]{32}$/D',$job)) return;
    $t=mauyi_reminder_table();
    $r=$wpdb->get_row($wpdb->prepare("SELECT * FROM $t WHERE job=%s AND state='waiting'",$job));
    if (!$r || (int)$r->due>$now) return;
    if (!mauyi_reminder_current($r,$now)) {mauyi_reminder_close($job,'waiting','blocked');return;}
    $won=$wpdb->update($t,['state'=>'sending','changed'=>time()],['job'=>$job,'state'=>'waiting','changed'=>$r->changed]);
    if ($won!==1) return;
    $token=mauyi_reminder_token($job);
    $mail=mauyi_followup_message($r->kind,$r->pack.'-'.$r->extras,$token);
    if (!$mail) {mauyi_reminder_close($job,'sending','blocked');return;}
    $r=$wpdb->get_row($wpdb->prepare("SELECT * FROM $t WHERE job=%s AND state='sending'",$job));
    if (!$r || ($r->pack.'-'.$r->extras)!==$mail['key'] || $r->kind!==$mail['kind']
        || !mauyi_reminder_current($r,$now)) {mauyi_reminder_close($job,'sending','blocked');return;}
    $headers=[
        'Content-Type: text/html; charset=UTF-8',
        'List-Unsubscribe: <https://mauyi.nl/api/jelly/stop?c='.$token.'>',
        'List-Unsubscribe-Post: List-Unsubscribe=One-Click',
    ];
    $plain=static function ($mailer) use ($mail) {$mailer->AltBody=$mail['text'];};
    add_action('phpmailer_init',$plain,50);
    $accepted=false;
    try {
        $accepted=wp_mail($r->email,$mail['subject'],$mail['html'],$headers);
    } catch (Throwable $e) {
        // Never retry an ambiguous handover to the provider.
    } finally {
        remove_action('phpmailer_init',$plain,50);
        mauyi_reminder_close($job,'sending',$accepted ? 'accepted' : 'uncertain');
    }
}
add_action('mauyi_requested_reminder','mauyi_reminder_send');

// Retain no plain address after cancellation or handoff. Expire jobs missed
// during downtime and remove spent slots, even if a worker never started.
add_action('wp_scheduled_delete',static function () {
    global $wpdb;
    if (get_option('mauyi_reminder_schema')!=='1') return;
    $t=mauyi_reminder_table();
    $wpdb->query($wpdb->prepare("UPDATE $t SET state='expired',email='',changed=%d WHERE state='waiting' AND due<%d",time(),time()-12*HOUR_IN_SECONDS));
    $wpdb->query($wpdb->prepare("UPDATE $t SET state='uncertain',email='',changed=%d WHERE state='sending' AND changed<%d",time(),time()-HOUR_IN_SECONDS));
    $wpdb->query($wpdb->prepare("UPDATE $t SET state='expired',changed=%d WHERE state='delivery' AND created_at<%d",time(),time()-90*DAY_IN_SECONDS));
    $wpdb->query($wpdb->prepare("DELETE FROM $t WHERE state NOT IN ('waiting','sending','delivery') AND changed<%d",time()-30*DAY_IN_SECONDS));
});

// Saved product request and the private opt-out for all three types.
// The checkout and reorder consents can only come from native WooCommerce.
add_action('rest_api_init',static function () {
    register_rest_route('mauyi/v1','/remember',[
        'methods'=>'POST','permission_callback'=>'__return_true',
        'callback'=>static function ($request) {
            if (!mauyi_reminder_available()) return new WP_Error('closed','De herinneringsmail staat nog uit.',['status'=>409]);
            $data=$request->get_json_params();
            if (!is_array($data) || count($data)!==4 || ($data['consent'] ?? null)!==true) return new WP_Error('request','Controleer de aanmelding.',['status'=>400]);
            $row=mauyi_reminder_candidate('keuze',$data['email'] ?? null,$data['pack'] ?? null,$data['extras'] ?? null,true,time());
            if (!$row) return new WP_Error('invalid','Controleer je e-mailadres en de gekozen producten.',['status'=>400]);
            $bucket='ma_saved_'.gmdate('YmdH');
            $count=(int)get_transient($bucket);
            if ($count>=80) return new WP_Error('busy','Probeer het later opnieuw.',['status'=>429]);
            set_transient($bucket,$count+1,2*HOUR_IN_SECONDS);
            $token=mauyi_reminder_queue($row);
            if (!$token) return new WP_Error('unavailable','We konden de herinnering niet vastleggen.',['status'=>503]);
            return ['ok'=>true,'token'=>$token];
        },
    ]);
    register_rest_route('mauyi/v1','/stop',[
        'methods'=>'POST','permission_callback'=>'__return_true',
        'callback'=>static function ($request) {
            if (!mauyi_reminder_cancel($request->get_param('token'))) return new WP_Error('invalid','Ongeldige afmeldlink.',['status'=>400]);
            return ['ok'=>true];
        },
    ]);
});

add_action('wc_ajax_mauyi_one_cart',static function () {
    if (!mauyi_reminder_available() || !WC()->session || !check_ajax_referer('ma-reminder','check',false)
        || ($_POST['consent'] ?? '')!=='yes') wp_send_json_error([],403);
    $line=mauyi_current_line();
    if (!$line || !mauyi_cart_matches() || ($_POST['pack'] ?? '')!==mauyi_jelly_pack($line)
        || ($_POST['extras'] ?? '')!==($line['mauyi_extras'] ?? 'none')) wp_send_json_error([],409);
    $email=wp_unslash($_POST['email'] ?? '');
    $row=mauyi_reminder_candidate('mandje',$email,mauyi_jelly_pack($line),$line['mauyi_extras'] ?? 'none',true,time());
    if (!$row) wp_send_json_error([],400);
    $bucket='ma_cart_'.gmdate('YmdH');
    if ((int)get_transient($bucket)>=80) wp_send_json_error([],429);
    set_transient($bucket,(int)get_transient($bucket)+1,2*HOUR_IN_SECONDS);
    $token=mauyi_reminder_queue($row);
    if (!$token) wp_send_json_error([],503);
    // A duplicate request has a neutral response. Preserve the active link
    // and cart reference if this was the same browser asking again.
    global $wpdb;
    $existing=WC()->session->get('ma_reminder_ref');
    if ($existing) {
        $prior=$wpdb->get_row($wpdb->prepare("SELECT mail_key,state FROM ".mauyi_reminder_table()." WHERE job=%s AND kind='mandje'",$existing));
        if ($prior && $prior->state==='waiting' && hash_equals($prior->mail_key,$row['mail_key'])) $token=mauyi_reminder_token($existing);
        elseif ($prior && $prior->state==='waiting') mauyi_reminder_close($existing,'waiting','cancelled');
    }
    if ($wpdb->get_var($wpdb->prepare("SELECT job FROM ".mauyi_reminder_table()." WHERE job=%s AND state='waiting'",$row['job']))) WC()->session->set('ma_reminder_ref',$row['job']);
    wp_send_json_success(['token'=>$token]);
});
add_action('woocommerce_checkout_update_order_review',static function ($serialized) {
    global $wpdb;
    if (!WC()->session || !($job=WC()->session->get('ma_reminder_ref'))) return;
    parse_str($serialized,$posted);
    $t=mauyi_reminder_table();
    $r=$wpdb->get_row($wpdb->prepare("SELECT state,mail_key FROM $t WHERE job=%s AND kind='mandje'",$job));
    if (!$r || $r->state!=='waiting') {WC()->session->__unset('ma_reminder_ref');return;}
    $line=mauyi_current_line();
    $email=$posted['billing_email'] ?? '';
    if (!is_string($email) || !hash_equals($r->mail_key,mauyi_reminder_key($email)) || !$line || !mauyi_cart_matches()) {
        mauyi_reminder_close($job,'waiting','cancelled');
        WC()->session->__unset('ma_reminder_ref');
        return;
    }
    $pack=mauyi_jelly_pack($line);
    $extras=$line['mauyi_extras'] ?? 'none';
    $wpdb->update($t,['pack'=>$pack,'extras'=>$extras,'price_cents'=>100*mauyi_basket_total($pack,$extras),'changed'=>time()],['job'=>$job,'state'=>'waiting']);
}, 90);
add_action('woocommerce_cart_emptied',static function () {
    if (isset($GLOBALS['mauyi_setting_pack']) || !WC()->session) return;
    if ($job=WC()->session->get('ma_reminder_ref')) {
        mauyi_reminder_close($job,'waiting','cancelled');
        WC()->session->__unset('ma_reminder_ref');
    }
});

// Record a separate, optional one-time request at checkout. An order alone
// never grants permission. Only a confirmed delivery starts its chosen delay.
add_action('woocommerce_checkout_create_order',static function ($order) {
    if (!mauyi_reminder_available() || !is_string($_POST['ma_refill'] ?? null)) return;
    $weeks=wp_unslash($_POST['ma_refill']);
    if (!in_array($weeks,['6','8','12'],true) || !$order->get_meta('_mauyi_pack')) return;
    $order->update_meta_data('_mauyi_refill_weeks',(int)$weeks);
    $order->update_meta_data('_mauyi_refill_rev',MAUYI_REMINDER_REV);
    $order->update_meta_data('_mauyi_refill_consent',time());
    $order->update_meta_data('_mauyi_refill_job',bin2hex(random_bytes(16)));
}, 80);
function mauyi_reminder_refill($order) {
    if (!mauyi_reminder_available() || !$order || $order->get_parent_id() || !$order->get_id()
        || $order->get_meta('_mauyi_testorder')==='yes' || $order->get_meta('_mauyi_refill_rev')!==MAUYI_REMINDER_REV) return null;
    $job=(string)$order->get_meta('_mauyi_refill_job');
    $at=(int)$order->get_meta('_mauyi_refill_consent');
    if (!preg_match('/^[a-f0-9]{32}$/D',$job) || !$at) return null;
    $row=mauyi_reminder_candidate('herhaal',$order->get_billing_email(),$order->get_meta('_mauyi_pack'),
        $order->get_meta('_mauyi_extras') ?: 'none',true,time(),$order->get_id(),(int)$order->get_meta('_mauyi_refill_weeks'),$at);
    if (!$row) return null;
    $row['job']=$job;
    $row['stop_hash']=hash('sha256',mauyi_reminder_token($job));
    return $row;
}
add_action('woocommerce_checkout_order_created',static function ($order) {
    $row=mauyi_reminder_refill($order);
    if (!$row) return;
    $row['state']='delivery';
    $row['email']='';
    $row['due']=0;
    mauyi_reminder_store($row);
}, 40);
add_action('mauyi_delivery_confirmed',static function ($order) {
    global $wpdb;
    $r=mauyi_reminder_refill($order);
    if (!$r || !mauyi_fulfilment_paid($order)) return;
    if (!mauyi_reminder_offer_open($r['pack'],$r['extras'])) {
        mauyi_reminder_close($r['job'],'delivery','blocked');
        return;
    }
    $won=$wpdb->update(mauyi_reminder_table(),['due'=>$r['due'],'state'=>'waiting','email'=>$r['email'],'changed'=>time()],
        ['job'=>$r['job'],'order_id'=>$r['order_id'],'mail_key'=>$r['mail_key'],'state'=>'delivery','price_cents'=>$r['price_cents']]);
    if ($won!==1) return;
    try {
        $action=as_schedule_single_action($r['due'],'mauyi_requested_reminder',[$r['job']],'mauyi-mail',true);
        if (!$action) throw new RuntimeException('No scheduled action');
    } catch (Throwable $e) {mauyi_reminder_close($r['job'],'waiting','blocked');}
});
add_action('woocommerce_email_after_order_table',static function ($order,$admin,$plain,$email=null) {
    global $wpdb;
    if ($admin || !($email instanceof WC_Email) || !in_array($email->id,['customer_processing_order','customer_on_hold_order','customer_completed_order'],true)) return;
    $r=mauyi_reminder_refill($order);
    if (!$r) return;
    $state=$wpdb->get_var($wpdb->prepare('SELECT state FROM '.mauyi_reminder_table().' WHERE job=%s',$r['job']));
    if (!in_array($state,['waiting','delivery'],true)) return;
    $text='Je koos voor één seintje om opnieuw te bestellen, '.$order->get_meta('_mauyi_refill_weeks').' weken na bezorging.';
    $url='https://mauyi.nl/jelly/afmelden#mail-'.mauyi_reminder_token($r['job']);
    if ($plain) {echo "\n".$text."\nAfmelden via ".$url."\n";return;}
    echo '<p>'.esc_html($text).' <a href="'.esc_url($url).'">Afmelden</a></p>';
},30,4);
function mauyi_reminder_checkout_view() {
    ?>
    <details class="mauyi-choice ma-reminder-choices">
        <summary>Eenmalige herinnering <span>(optioneel)</span></summary>
        <div class="ma-mandje">
            <label>
                <input type="checkbox" class="ma-request">
                <span>Mail me één keer over deze winkelmand als ik niet bestel. Na ongeveer drie uur, of de volgende ochtend.</span>
            </label>
            <button type="button" class="ma-remember-cart" data-check="<?= esc_attr(wp_create_nonce('ma-reminder')) ?>">Herinnering bewaren</button>
            <p class="ma-reminder-state" role="status"></p>
        </div>
        <div class="ma-refill">
            <label for="ma-refill">Wil je na bezorging één mail om opnieuw te bestellen?</label>
            <select id="ma-refill" name="ma_refill">
                <option value="0" selected>Nee, geen mail</option>
                <option value="6">Ja, na 6 weken</option>
                <option value="8">Ja, na 8 weken</option>
                <option value="12">Ja, na 12 weken</option>
            </select>
        </div>
        <p>Hiervoor gebruiken we je e-mailadres uit de kassa. Je kunt je altijd afmelden. <a href="https://mauyi.nl/privacy" target="_blank" rel="noopener">Privacy</a></p>
    </details>
    <?php
}
add_action('woocommerce_checkout_after_customer_details',static function () {
    if (mauyi_reminder_available() && mauyi_current_line()) mauyi_reminder_checkout_view();
});
function mauyi_reminder_checkout_script() {
    return <<<'JS'
(function(){
    var panel=document.querySelector('.ma-reminder-choices');
    if(!panel) return;
    var request=panel.querySelector('.ma-request'),cta=panel.querySelector('.ma-remember-cart'),out=panel.querySelector('.ma-reminder-state');
    cta.addEventListener('click',async function(){
        var field=document.getElementById('billing_email');
        if(!request.checked){out.textContent='Vink aan dat je één herinnering wilt ontvangen.';request.focus();return;}
        if(!field||!field.value||!field.checkValidity()){out.textContent='Vul bovenaan eerst je e-mailadres in.';if(field)field.focus();return;}
        var current=document.querySelector('.mauyi-set-total');
        if(!current){out.textContent='Wacht tot de kassa je keuze heeft bijgewerkt.';return;}
        cta.disabled=true;out.textContent='Even geduld…';
        try{
            var payload=new URLSearchParams({email:field.value,pack:current.dataset.pack,extras:current.dataset.extras,check:cta.dataset.check,consent:'yes'});
            var res=await fetch('/kassa?wc-ajax=mauyi_one_cart',{method:'POST',credentials:'same-origin',referrerPolicy:'no-referrer',body:payload});
            var details=await res.json();
            var token=details && details.data && details.data.token;
            if(!res.ok || !details.success || !/^[a-f0-9]{52}$/.test(token))throw new Error();
            out.textContent='Verzoek verwerkt. Bij meerdere verzoeken geldt je eerste afmeldlink. ';
            var a=document.createElement('a');
            a.href='/jelly/afmelden#mail-'+token;
            a.textContent='Afmelden';
            a.rel='noopener noreferrer';
            a.target='_blank';
            out.appendChild(a);
            cta.hidden=true; request.closest('label').hidden=true;
        }catch(e){
            out.textContent='Niet bewaard. Controleer je e-mailadres en je productkeuze.';
            cta.disabled=false;
        }
    });
})();
JS;
}
add_action('wp_enqueue_scripts',static function () {
    if (is_checkout() && !is_wc_endpoint_url() && mauyi_reminder_available()) wp_add_inline_script('wc-checkout',mauyi_reminder_checkout_script(),'after');
},70);



// Status counts refer to the current slots. There is no customer list, export,
// send control, email address or cancellation token in this view.
function mauyi_reminder_panel($filter) {
    global $wpdb;
    $key=isset(mauyi_launch_options()[$filter]) ? $filter : 'single-none';
    $option=mauyi_launch_options()[$key];
    $active=mauyi_reminder_available();
    $states=['delivery'=>'Wacht op bezorging','waiting'=>'Wacht op tijdstip','sending'=>'Bezig','accepted'=>'Overgedragen','uncertain'=>'Onzeker','cancelled'=>'Afgemeld','purchased'=>'Al besteld','blocked'=>'Gestopt','expired'=>'Verlopen'];
    $numbers=[];
    if (get_option('mauyi_reminder_schema')==='1') {
        $t=mauyi_reminder_table();
        $rows=$wpdb->get_results("SELECT state, COUNT(*) AS n FROM $t GROUP BY state");
        foreach ((array)$rows as $item) {
            if (isset($states[$item->state])) $numbers[$item->state]=(int)$item->n;
        }
    }
    ?>
    <section class="ma-flow ma-reminders" id="ma-followups" aria-labelledby="ma-rt-title">
      <h2 id="ma-rt-title">Herinneringen op verzoek</h2>
      <p class="ma-launch-state"><b><?= $active ? 'Actief voor nieuwe verzoeken.' : 'Verzending staat uit.' ?></b>
      Alleen na een aparte keuze van de klant. Een inschrijving voor de lancering of een ingevuld adres is hiervoor onvoldoende.</p>
      <ol class="ma-timing">
        <li><b>Keuze</b>De volgende ochtend om 11.00 uur.</li>
        <li><b>Winkelmand</b>Na 3 uur, tussen 09.00 en 21.00 uur. Vervangt een eerdere aanvraag voor een bewaarde keuze.</li>
        <li><b>Nieuwe flacon</b>Eenmalig na 6, 8 of 12 weken vanaf bevestigde bezorging en alleen bij volledige betaling.</li>
      </ol>
      <p>Bij een nieuwe bestelling met hetzelfde adres of afmelding vervalt de eerdere herinnering. De tijden gelden voor Nederland. Een prijswijziging stopt het bericht.</p>
      <?php if ($numbers) : ?>
        <h3>Alle verzoeken in de wachtrij en recente afhandeling</h3>
        <ul class="ma-rt-counts">
        <?php foreach ($states as $state=>$name) : if (empty($numbers[$state])) continue; ?>
            <li><?= esc_html($name) ?> <b><?= $numbers[$state] ?></b></li>
        <?php endforeach; ?>
        </ul>
        <p>Alle productkeuzes samen. Eén registratie per adres. Afgehandelde verzoeken vervallen na 30 dagen. Overgedragen betekent dat de maildienst de mail aannam. Aankomst in de inbox is daarmee niet bevestigd.</p>
      <?php endif; ?>
      <p>Voorbeeld voor <b><?= esc_html($option['label']) ?></b>. <a href="#ma-launch">Kies een andere combinatie in de Mailstudio</a>.</p>
      <details class="ma-draft ma-rt-draft">
        <summary><span>Bekijk de drie ontwerpen</span> · €<?= mauyi_basket_total($option['pack'],$option['extras']) ?></summary>
        <div class="ma-creative">
          <p>Concepten zonder klantgegevens. De persoonlijke afmeldlink wordt pas bij verzending toegevoegd.</p>
          <div class="ma-preview-grid">
            <?php foreach (mauyi_followup_types() as $kind=>$label) :
              mauyi_preview_pane(mauyi_followup_message($kind,$key),'rt-'.$kind,$label,$option,true);
            endforeach; ?>
          </div>
        </div>
      </details>
    </section>
    <?php
}
