<?php
/** Standalone dry run. No WordPress bootstrap, network, real mail or scheduler. */
if (PHP_SAPI!=='cli' || defined('ABSPATH')) exit(1);
define('ABSPATH',__DIR__.'/'); define('HOUR_IN_SECONDS',3600); define('DAY_IN_SECONDS',86400);
function check_ma($ok,$msg) {if (!$ok) throw new RuntimeException($msg);}
function wp_salt($key) {return 'offline-'.$key;}
function wp_date($format,$stamp,$tz) {return (new DateTimeImmutable('@'.$stamp))->setTimezone($tz)->format($format);}
function is_email($e){return filter_var($e,FILTER_VALIDATE_EMAIL);}
function wp_unslash($v){return $v;}
function esc_attr($v){return htmlspecialchars($v,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
function wp_create_nonce($v){return 'mock-nonce';}
function add_filter(...$args){}
function add_action($name,$callback,$priority=10,...$rest){$GLOBALS['hooks'][$name][$priority][]=$callback;}
function remove_action($name,$callback,$priority=10){$GLOBALS['hooks'][$name][$priority]=array_filter($GLOBALS['hooks'][$name][$priority]??[],fn($v)=>$v!==$callback);}
function fire_ma($name,...$args){$actions=$GLOBALS['hooks'][$name]??[];ksort($actions);foreach($actions as $list)foreach($list as $callback)$callback(...$args);}
function mauyi_is_open(){return $GLOBALS['on'];}
// The availability-local suite exercises the real catalogue and stock matrix.
// Inject its output here so each dispatch checkpoint can lose availability.
function mauyi_public_offers(){
    $snapshot=array_shift($GLOBALS['offer_snapshots']);
    if($snapshot==='error')throw new RuntimeException('Mock stock read failed');
    return $snapshot ?? array_fill_keys(array_keys(mauyi_launch_options()),true);
}
function mauyi_mail_transport_ready(){return $GLOBALS['ready'];}
function get_option($key,$default=''){return $GLOBALS['config'][$key]??$default;}
function as_schedule_single_action($stamp,$hook,$args,$group,$unique){
    check_ma($hook==='mauyi_requested_reminder' && $group==='mauyi-mail' && $unique && count($args)===1 && preg_match('/^[a-f0-9]{32}$/D',$args[0]),'Only opaque job IDs may leave the queue');
    if($GLOBALS['failed_queue']) return 0;
    $GLOBALS['jobs'][]=[$stamp,$args[0]];
    return count($GLOBALS['jobs']);
}
function wp_mail($to,$subject,$html,$headers){
    check_ma(str_ends_with($to,'@example.com'),'Fixture address required');
    $mailer=(object)['AltBody'=>''];fire_ma('phpmailer_init',$mailer);
    $lines=implode("\n",$headers);
    check_ma(str_contains($lines,'List-Unsubscribe-Post: List-Unsubscribe=One-Click'),'RFC8058');
    check_ma(preg_match('~<https://mauyi\.nl/api/jelly/stop\?c=([a-f0-9]{52})>~',$lines,$m),'POST url');
    $link='https://mauyi.nl/jelly/afmelden#mail-'.$m[1];
    check_ma(str_contains($html,$link) && str_contains($mailer->AltBody,$link),'Matching private cancel links');
    check_ma(!str_contains($html,$to) && !str_contains($mailer->AltBody,$to),'Recipient not tracked in URLs');
    $GLOBALS['out'][]=[$subject,$m[1]];
    if($GLOBALS['failure']==='throw')throw new RuntimeException('Handoff');
    return $GLOBALS['failure']==='';
}
class WC_Order {
    public $meta=['_mauyi_pack'=>'duo','_mauyi_extras'=>'both'];
    public $paid=15200, $refunded=0;
    public function __construct(public $id, public $address){}
    public function get_id(){return $this->id;}
    public function get_parent_id(){return 0;}
    public function get_type(){return 'shop_order';}
    public function get_billing_email(){return $this->address;}
    public function get_meta($key){return $this->meta[$key]??'';}
    public function update_meta_data($key,$v){$this->meta[$key]=$v;}
    public function get_total(){return 152;}
    public function get_total_refunded(){return $this->refunded;}
}
function mauyi_fulfilment_order($id){return $GLOBALS['orders'][$id]??null;}
function wc_get_order($id){return mauyi_fulfilment_order($id);}
function mauyi_fulfilment_paid($o){return $o->paid>0 && $o->refunded===0;}
function mauyi_collected_cents($o){return $o->paid;}
function wc_get_order_statuses(){return ['wc-pending'=>'open','wc-on-hold'=>'on hold','wc-processing'=>'paid'];}
function wc_get_orders($args){
    check_ma(in_array('wc-pending',$args['status']) && in_array('wc-partially-paid',$args['status']),'Pending & deposits');
    if($GLOBALS['read_failure']){$GLOBALS['wpdb']->last_error='DB';return [];}
    return array_diff($GLOBALS['purchases'][$args['billing_email']]??[],$args['exclude']);
}
function mauyi_jobs_table(){return 'wp_delivery';}
function wc_get_product_id_by_sku($sku){return $sku;}
function wc_get_product($sku){return new class($sku){
    public function __construct(public $sku){}
    public function get_sku(){return $this->sku;}
    public function get_meta($key){return $GLOBALS['link'] ? MAUYI_PRODUCTS[$this->sku]['supplier'] : 'na';}
    public function get_status(){return 'publish';}
    public function is_in_stock(){return $GLOBALS['stock'];}
};}
$wpdb=new class{
    public $prefix='wp_', $last_error='', $db;
    public function __construct(){
        $this->db=new PDO('sqlite::memory:');
        $this->db->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
        $this->db->exec('CREATE TABLE wp_mauyi_reminder(mail_key TEXT PRIMARY KEY,job TEXT UNIQUE,stop_hash TEXT UNIQUE,email TEXT,kind TEXT,pack TEXT,extras TEXT,price_cents INTEGER,order_id INTEGER,consent_version TEXT,consent_at INTEGER,created_at INTEGER,due INTEGER,state TEXT,changed INTEGER)');
        $this->db->exec('CREATE TABLE wp_delivery(order_id INTEGER PRIMARY KEY,state TEXT,rehearsal INTEGER)');
    }
    public function prepare($sql,...$params){
        return preg_replace_callback('/%[ds]/',function($m)use(&$params){$v=array_shift($params);return $m[0]==='%d'?(string)(int)$v:$this->db->quote($v);},$sql);
    }
    public function query($sql){$this->last_error='';return $this->db->exec($sql);}
    public function insert($t,$row){$keys=implode(',',array_keys($row));$qs=implode(',',array_fill(0,count($row),'?'));$st=$this->db->prepare("INSERT INTO $t ($keys) VALUES ($qs)");$st->execute(array_values($row));return $st->rowCount();}
    public function update($t,$set,$where){
        $vals=implode('=?,',array_keys($set)).'=?';$keys=implode('=? AND ',array_keys($where)).'=?';
        $s=$this->db->prepare("UPDATE $t SET $vals WHERE $keys");
        $s->execute(array_merge(array_values($set),array_values($where)));return $s->rowCount();
    }
    public function get_row($sql){$this->last_error='';return $this->db->query($sql)->fetch(PDO::FETCH_OBJ);}
    public function get_var($sql){$this->last_error='';return $this->db->query($sql)->fetchColumn();}
};
$on=$ready=$stock=$link=true;
$read_failure=$failed_queue=false;
$failure='';
$jobs=$out=$orders=$purchases=$config=$hooks=$offer_snapshots=[];
$root=dirname(__DIR__).'/mu/';
require $root.'mauyi-packs.php';
// The core pack/cart fixture has its own integration suite.
$hooks=[];
require $root.'mauyi-launch-design.php';
require $root.'mauyi-launch.php';
require $root.'mauyi-followup-design.php';
require $root.'mauyi-reminders.php';
function ma_row($job){global $wpdb;return $wpdb->get_row($wpdb->prepare("SELECT * FROM wp_mauyi_reminder WHERE job=%s",$job));}
function ma_state($job,$state){$r=ma_row($job);check_ma($r && $r->state===$state,"Expected $state");if($state!=='waiting')check_ma($r->email==='','Address retained');}
function ma_date($date){return (new DateTimeImmutable($date,new DateTimeZone('Europe/Amsterdam')))->getTimestamp();}
function ma_candidate($kind='keuze',$name=null,$pack='single',$extra='none'){
    return mauyi_reminder_candidate($kind,($name?:bin2hex(random_bytes(6))).'@example.com',$pack,$extra,true,ma_date('2026-12-15 13:15'));
}
function ma_delivery($id,$weeks=8){
    global $orders,$wpdb,$purchases;
    $order=$orders[$id]=new WC_Order($id,"order-$id@example.com");
    $purchases[$order->address]=[$id];
    $_POST=['ma_refill'=>(string)$weeks];
    fire_ma('woocommerce_checkout_create_order',$order);
    fire_ma('woocommerce_checkout_order_created',$order);
    $job=$order->get_meta('_mauyi_refill_job');
    if($job)ma_state($job,'delivery');
    $wpdb->insert('wp_delivery',['order_id'=>$id,'state'=>'delivered','rehearsal'=>0]);
    return [$order,$job];
}
check_ma(!mauyi_reminder_available(),'Off by default');
$config=['mauyi_reminder_schema'=>'1','mauyi_reminders_enabled'=>'yes'];
$on=false;
check_ma(!mauyi_reminder_queue(ma_candidate()),'Cannot schedule when store is closed');
$on=true;$ready=false;
check_ma(!mauyi_reminder_available(),'Cannot schedule if no mail service');
$ready=true;
check_ma(mauyi_reminder_available(),'Missing active branch');
foreach([
    ['keuze','2026-03-28 23:30',0,'2026-03-29 11:00'],
    ['keuze','2026-10-24 23:30',0,'2026-10-25 11:00'],
    ['mandje','2026-12-15 17:59',0,'2026-12-15 20:59'],
    ['mandje','2026-12-15 18:00',0,'2026-12-16 09:00'],
    ['mandje','2026-12-15 22:30',0,'2026-12-16 09:00'],
    ['mandje','2026-03-29 00:01',0,'2026-03-29 09:00'],
    ['mandje','2026-10-25 00:01',0,'2026-10-25 09:00'],
    ['herhaal','2026-03-19 20:00',6,'2026-04-30 10:00'],
    ['herhaal','2026-10-15 19:42',8,'2026-12-10 10:00'],
    ['herhaal','2026-12-15 19:42',12,'2027-03-09 10:00'],
] as [$kind,$from,$weeks,$want]) check_ma(mauyi_reminder_due($kind,ma_date($from),$weeks)===ma_date($want),'Timing '.$from);
check_ma(!mauyi_reminder_due('herhaal',time(),2),'Invalid weeks');
check_ma(!mauyi_reminder_candidate('keuze','hi@example.com','single','none','true',time()),'Consent must be boolean');
check_ma(!mauyi_reminder_candidate('keuze','bad','single','none',true,time()),'Address');
check_ma(!mauyi_reminder_candidate('keuze','hi@example.com',[],'none',true,time()),'Pack types');
check_ma(!mauyi_reminder_candidate('herhaal','hi@example.com','single','none',true,time(),0,6),'Order missing');
check_ma(!mauyi_reminder_candidate('newsletter','hi@example.com','single','none',true,time()),'Unsupported');
check_ma(!mauyi_reminder_queue(mauyi_reminder_candidate('mandje','test@example.invalid','single','none',true,time())),'Never schedule a test fixture');
check_ma(!$out && !$jobs,'Not queued');
foreach ([[],['single-none'=>true],['duo-cream'=>1],['duo-cream'=>false],'error'] as $closed) {
    $queueBefore=count($jobs);
    $offer_snapshots=[$closed];
    check_ma(!mauyi_reminder_queue(ma_candidate('keuze',null,'duo','cream')),'No unverified or unavailable choice');
    check_ma(count($jobs)===$queueBefore && !$out && !$offer_snapshots,'Closed option must not enter the queue');
    foreach([0,1] as $at) {
        $blocked=ma_candidate('mandje',null,'duo','cream');
        check_ma(mauyi_reminder_queue($blocked),'Precondition');
        $offer_snapshots=$at ? [['duo-cream'=>true],$closed] : [$closed];
        mauyi_reminder_dispatch($blocked['job'],$blocked['due']);
        ma_state($blocked['job'],'blocked');
        check_ma(!$out && !$offer_snapshots,'Unavailable set at dispatch');
    }
}
$jobs=[];
[$unavailable,$unavailableJob]=ma_delivery(611);
$offer_snapshots=[['single-none'=>true,'duo-both'=>false]];
fire_ma('mauyi_delivery_confirmed',$unavailable);
ma_state($unavailableJob,'blocked');
check_ma(!$out && !$jobs && !$offer_snapshots,'Unavailable reorder at delivery');
echo "Unavailable sets rejected before scheduling, on delivery and at both dispatch checks\n";
foreach(mauyi_launch_options() as $key=>$option)foreach(mauyi_followup_types() as $kind=>$_){
    $token=mauyi_reminder_token(bin2hex(random_bytes(16)));
    $m=mauyi_followup_message($kind,$key,$token);
    parse_str(parse_url($m['link'],PHP_URL_QUERY),$args);
    check_ma(($args['set']??'single')===$option['pack'] && ($args['extra']??'none')===$option['extras'],'Landing');
    check_ma($args['via']==='mail-'.$kind.'-'.$key && str_contains($m['txt'],$m['link']) && str_contains($m['html'],mauyi_mail_escape($m['link'])),'Link');
    check_ma($m['total']===mauyi_basket_total($option['pack'],$option['extras']) && str_contains($m['html'],'€'.$m['total']),'Price');
    check_ma(str_contains($m['txt'],'#mail-'.$token) && str_contains($m['html'],'#mail-'.$token) && !str_contains($m['link'],$token),'Cancellation URL');
    check_ma(!str_contains($m['html'],'<script') && !str_contains($m['html'],'<form') && strlen($m['html'])<80000,'Email-safe draft');
}
echo "36 drafts, 10 Amsterdam time checks incl. DST, consent, store and transport checks OK\n";
$choice=ma_candidate('keuze','first');
$original=mauyi_reminder_queue($choice);
$repeat=mauyi_reminder_queue(ma_candidate('keuze','FiRST'));
check_ma(count($jobs)===1 && $original!==$repeat,'Duplicate or exposed original');
$basket=ma_candidate('mandje','first','duo','both');
$token=mauyi_reminder_queue($basket);
check_ma($token && count($jobs)===2 && !ma_row($choice['job']),'Cart supersedes saved product');
mauyi_reminder_queue(ma_candidate('keuze','first'));
check_ma(count($jobs)===2,'Saved product must not supersede cart');
mauyi_reminder_dispatch($choice['job'],$choice['due']);
mauyi_reminder_dispatch($basket['job'],$basket['due']-1);
check_ma(!$out,'No superseded or early dispatch');
check_ma(!mauyi_reminder_cancel('invalid') && mauyi_reminder_cancel($token) && mauyi_reminder_cancel($token),'Cancel');
ma_state($basket['job'],'cancelled');
mauyi_reminder_dispatch($basket['job'],$basket['due']);
check_ma(!$out,'Cancelled');
foreach(['ordered','out-of-stock','supplier-mismatch','late','off','price','consent','wrong-contact','bad-token','db-error','no-transport','night','webhook'] as $reason){
    $r=ma_candidate('mandje',null,'duo','cream');mauyi_reminder_queue($r);
    $now=$r['due'];$where=['job'=>$r['job']];
    switch($reason){
      case 'ordered':$purchases[$r['email']]=[92];break;
      case 'out-of-stock':$stock=false;break;
      case 'supplier-mismatch':$link=false;break;
      case 'late':$now+=86400;break;
      case 'off':$on=false;break;
      case 'price':$wpdb->update(mauyi_reminder_table(),['price_cents'=>10],$where);break;
      case 'consent':$wpdb->update(mauyi_reminder_table(),['consent_version'=>'old'],$where);break;
      case 'wrong-contact':$wpdb->update(mauyi_reminder_table(),['email'=>'else@example.com'],$where);break;
      case 'bad-token':$wpdb->update(mauyi_reminder_table(),['stop_hash'=>'bad'],$where);break;
      case 'db-error':$read_failure=true;break;
      case 'no-transport':$ready=false;break;
      case 'night':$now+=5*3600;break;
      case 'webhook':$orders[95]=new WC_Order(95,$r['email']);fire_ma('woocommerce_payment_complete',95);break;
    }
    mauyi_reminder_dispatch($r['job'],$now);
    ma_state($r['job'],$reason==='webhook'?'purchased':'blocked');
    check_ma(!$out,'Unexpected handoff '.$reason);
    $stock=$on=$ready=$link=true;$read_failure=false;
}
$failed_queue=true;$r=ma_candidate();
check_ma(!mauyi_reminder_queue($r),'Queue failure');ma_state($r['job'],'blocked');$failed_queue=false;
echo "Suppression, purchase, price, stock, race/replay and provider guards OK\n";
foreach(['','throw','false',''] as $i=>$failure){
    $r=ma_candidate($i?'mandje':'keuze');$token=mauyi_reminder_queue($r);
    mauyi_reminder_dispatch($r['job'],$r['due']);
    mauyi_reminder_dispatch($r['job'],$r['due']);
    ma_state($r['job'],$failure?'uncertain':'accepted');
    check_ma(count($out)===$i+1 && $out[$i][1]===$token && empty($hooks['phpmailer_init'][50]),'Replay guard');
}
$before=count($jobs);
foreach([0,5,50] as $i=>$weeks){[$order,$job]=ma_delivery(100+$i,$weeks);check_ma(!$job,'No consent');}
foreach(['cancel-early','cancel-late','refunded','unpaid','balance','no-delivery','reordered','changed','test','address','normal','normal','normal'] as $i=>$reason){
    $weeks=[6,8,12][$i%3];
    [$order,$job]=ma_delivery(200+$i,$weeks);
    $token=mauyi_reminder_token($job);
    if($reason==='cancel-early')mauyi_reminder_cancel($token);
    if($reason==='unpaid')$order->paid=0;
    $before=count($jobs);
    fire_ma('mauyi_delivery_confirmed',$order);
    fire_ma('mauyi_delivery_confirmed',$order);
    if(in_array($reason,['cancel-early','unpaid'],true)){check_ma(count($jobs)===$before,'Early stop');continue;}
    check_ma(count($jobs)===$before+1 && ma_row($job)->due===mauyi_reminder_due('herhaal',time(),$weeks),'Delivery schedules once');
    $now=ma_row($job)->due;
    if($reason==='cancel-late')mauyi_reminder_cancel($token);
    if($reason==='refunded')$order->refunded=5;
    if($reason==='balance')$order->paid=7600;
    if($reason==='no-delivery')$wpdb->update('wp_delivery',['state'=>'shipping'],['order_id'=>$order->id]);
    if($reason==='reordered')$purchases[$order->address][]=505;
    if($reason==='changed')$order->meta['_mauyi_extras']='none';
    if($reason==='test')$order->meta['_mauyi_testorder']='yes';
    if($reason==='address')$order->address='other@example.com';
    $n=count($out);mauyi_reminder_dispatch($job,$now);
    ma_state($job,$reason==='normal'?'accepted':($reason==='cancel-late'?'cancelled':'blocked'));
    check_ma(count($out)===$n+($reason==='normal'?1:0),'After-delivery guard '.$reason);
}
$old=ma_candidate();$old['due']=time()-13*3600;mauyi_reminder_store($old);
fire_ma('wp_scheduled_delete');
ma_state($old['job'],'expired');
$wpdb->update(mauyi_reminder_table(),['changed'=>time()-31*DAY_IN_SECONDS],['job'=>$old['job']]);
fire_ma('wp_scheduled_delete');
check_ma(!ma_row($old['job']),'Retention');
echo "Opt-in, full payment after delivery, 6/8/12 weeks, no repeat, exclusion and retention OK. In-memory database. No external actions.\n";
