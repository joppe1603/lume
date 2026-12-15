<?php
/** Standalone integration with real MAUYI hooks, atomic SQLite rows, fake payment/bank and vendor.
 * No WordPress site, no key, no outbound connection, no real mail or scheduler jobs.
 */
namespace Selfnamed\Model {
    class Setup{function is_ready(){return $GLOBALS['case']!=='setup';}}
    class Orders_Sync{function sync($ids){\fake_supplier($ids);}}
}
namespace {
if (PHP_SAPI!=='cli'||defined('ABSPATH'))exit(1);
define('ABSPATH',__DIR__.'/');
define('DAY_IN_SECONDS',86400);
function ensure_ma($condition,$why){if(!$condition)throw new RuntimeException($why.' / case '.$GLOBALS['case']);}
class WP_Error{function __construct(public $code,public $message){}}
function is_wp_error($v){return $v instanceof WP_Error;}
function absint($value){return abs((int)$value);}
function current_time(...$args){return gmdate('Y-m-d H:i:s');}
function wp_json_encode($v){return json_encode($v);}
function wp_salt($key){return 'local-in-memory-salt';}
function sanitize_text_field($v){return trim(strip_tags((string)$v));}
function add_action($name,$callback,$priority=10,$args=1){$GLOBALS['hooks'][$name][$priority][]=[$callback,$args];}
function add_filter(...$args){add_action(...$args);}
function remove_filter($k,$fn){foreach(($GLOBALS['hooks'][$k]??[]) as $p=>$hooks)foreach($hooks as $i=>$h)if($fn===$h[0])unset($GLOBALS['hooks'][$k][$p][$i]);}
function apply_filters($k,$value,...$more){
    $set=$GLOBALS['hooks'][$k]??[];ksort($set);
    foreach($set as $hooks)foreach($hooks as [$fn,$max])$value=$fn(...array_slice([$value,...$more],0,$max));
    return $value;
}
function do_action($k,...$args){$set=$GLOBALS['hooks'][$k]??[];ksort($set);foreach($set as $hooks)foreach($hooks as [$fn,$max])$fn(...array_slice($args,0,$max));}
function get_option($key,$default=false){return $GLOBALS['flags'][$key]??$default;}
function update_option($k,$v,...$more){$GLOBALS['flags'][$k]=$v;}
function delete_option($k){unset($GLOBALS['flags'][$k]);}
function add_option($k,$v,...$more){if(array_key_exists($k,$GLOBALS['flags']))return false;$GLOBALS['flags'][$k]=$v;return true;}
function mauyi_is_open(){return $GLOBALS['case']!=='shop_off';}
function ma_has_withdrawal($id){return $GLOBALS['case']==='withdrawn'||$GLOBALS['withdrawn'];}
function as_enqueue_async_action($hook,$args,$group,$unique=false){
    ensure_ma($group==='mauyi'&&$unique,'Unique scheduler group');
    $GLOBALS['queue'][$hook.':'.$args['order_id']]=[$hook,$args['order_id']];return 1;
}
function wc_get_order($id){return $GLOBALS['orders'][$id]??false;}
function wc_get_orders($query){return (int)$query['parent']===8001?$GLOBALS['parts']:[];}
function scheduled($name){
    $id=8001;
    unset($GLOBALS['queue'][$name.':'.$id]);
    do_action($name,$id);
}
function wp_safe_remote_get($url,$options){
    // No HTTP implementation. This function only returns a synthetic response.
    global $case,$paidOrder,$gets;
    ++$gets;
    ensure_ma($url==='https://api.mollie.com/v2/payments/tr_MA00000001'&&$options['redirection']===0,'Payment gateway destination');
    if($case==='timeout_get')return new WP_Error('timeout','No answer');
    $id=$paidOrder->get_id();
    $amount=number_format($paidOrder->get_total(),2,'.','');
    return [
        'id'=>'tr_MA00000001','method'=>'ideal','status'=>$case==='pending'?'pending':'paid','mode'=>$case==='test_payment'?'test':'live',
        'paidAt'=>'2026-12-15T10:00:00+01:00','amount'=>['value'=>$case==='wrong_amount'?'1.00':$amount,'currency'=>$case==='dollars'?'USD':'EUR'],
        'metadata'=>['order_id'=>$case==='wrong_id'?$id+1:$id],
        'amountChargedBack'=>['currency'=>'EUR','value'=>$case==='chargeback'?'1.00':'0.00'],
        'amountRefunded'=>['currency'=>'EUR','value'=>$case==='mollie_refund'?'0.01':'0.00']
    ];
}
function wp_remote_retrieve_response_code($r){return 200;}
function wp_remote_retrieve_body($r){return json_encode($r);}
class SampleLine{
    function __construct(public $sku,public $qty,public $price){}
    function get_product(){return $this;}
    function get_sku(){return $this->sku;}
    function get_quantity(){return $this->qty;}
    function get_total(){return $this->price*$this->qty;}
    function get_total_tax(){return 0;}
    function get_meta($k){return $k==='_selfnamed_product_id'?MAUYI_PRODUCTS[$this->sku]['supplier']:'';}
    function is_in_stock(){return $GLOBALS['case']!=='no_stock';}
    function has_enough_stock($n){return $n>=1&&$n<=3;}
}
class ExampleShippingLine{
    function get_method_id(){return 'free_shipping';}
    function get_meta($k){return $k==='_selfnamed_method_shipping_group'&&$GLOBALS['case']!=='shipping_unknown'?'STANDARD':'';}
    function get_total(){return $GLOBALS['case']==='added_shipping'?7.48:0;}
    function get_total_tax(){return 0;}
}
class SampleSale{
    public $meta=[],$lines=[],$notes=[],$refund=0,$shipping=[];
    function __construct(public $id,public $parent,public $status,public $total){}
    function get_id(){return $this->id;}
    function get_parent_id(){return $this->parent;}
    function get_type(){return $this->parent?'awcdp_payment':'shop_order';}
    function get_items(){return $this->lines;}
    function get_shipping_methods(){return [new ExampleShippingLine()];}
    function get_total(){return $this->total;}
    function get_total_refunded(){return $this->refund;}
    function get_fees(){return [];}
    function has_status($list){return in_array($this->status,(array)$list,true);}
    function get_currency(){return 'EUR';}
    function get_date_created(){return new \DateTimeImmutable('-3 hours');}
    function get_meta($k){return $this->meta[$k]??'';}
    function get_payment_method(){return 'mollie_wc_gateway_ideal';}
    function get_transaction_id(){return $this->get_meta('_mollie_payment_id');}
    function get_billing_email(){return 'bepaaltzelf@example.invalid';}
    function get_address($type){
        if($type==='shipping')return $this->shipping;
        return ['postcode'=>$GLOBALS['case']==='address'?'':'1234 ZZ','city'=>'Teststad','country'=>'NL','first_name'=>'Robin','last_name'=>'Voorbeeld','address_1'=>'Fictieve straat 1','address_2'=>'','email'=>$this->get_billing_email(),'phone'=>'0000'];
    }
    function get_shipping_address_1(){return $this->shipping['address_1']??'';}
    function get_shipping_country(){return $this->shipping['country']??'';}
    function get_shipping_postcode(){return $this->shipping['postcode']??'';}
    function set_address($a,$type){ensure_ma($type==='shipping','Address scope');$this->shipping=$a;}
    function save(){}
    function update_meta_data($k,$v){$this->meta[$k]=$v;}
    function delete_meta_data($k){unset($this->meta[$k]);}
    function save_meta_data(){}
    function add_order_note($value,$customer=false){$this->notes[]=[$value,$customer];}
    function needs_payment(){return $this->status==='pending';}
    function get_checkout_payment_url(){return 'https://example.invalid/pay';}
}
class AtomicJobs{
 public $prefix='test_',$db;
 function __construct($path=':memory:',$create=true){
    $this->db=new \PDO('sqlite:'.$path);
    $this->db->exec("PRAGMA busy_timeout=10000");
    if(!$create)return;
    $this->db->exec("CREATE TABLE test_supplier_attempts (id INTEGER)");
    $this->db->exec("CREATE TABLE test_mauyi_fulfilment (order_id INTEGER PRIMARY KEY,state TEXT DEFAULT 'waiting',rehearsal INTEGER,received_cents INTEGER DEFAULT 0,cost_cents INTEGER DEFAULT 0,evidence TEXT DEFAULT '',supplier_ref TEXT UNIQUE,tracking TEXT DEFAULT '',updated_at TEXT)");
 }
 function prepare($sql,...$vals){return [$sql,$vals];}
 function stmt($q){
    [$sql,$vals]=$q;
    $sql=str_replace(['%d','%s','UTC_TIMESTAMP()','ON DUPLICATE KEY UPDATE order_id=order_id'],['?','?','CURRENT_TIMESTAMP','ON CONFLICT(order_id) DO NOTHING'],$sql);
    $stmt=$this->db->prepare($sql);$stmt->execute($vals);return $stmt;
 }
 function query($q){return $this->stmt($q)->rowCount();}
 function get_row($q){return $this->stmt($q)->fetchObject();}
 function get_var($q){return $this->stmt($q)->fetchColumn();}
 function update($t,$data,$where){
    $clauses=[];$values=array_values($data);
    foreach($where as $key=>$v){$clauses[]=$key.($v===null?' IS NULL':'=?');if($v!==null)$values[]=$v;}
    $sql="UPDATE $t SET ".implode('=?,',array_keys($data))."=? WHERE ".implode(' AND ',$clauses);
    return $this->query([$sql,$values]);
 }
 function row(){return $this->db->query('SELECT * FROM test_mauyi_fulfilment WHERE order_id=8001')->fetchObject();}
}
function fake_supplier($ids){
    global $order,$case,$sent,$withdrawn;
    ensure_ma($ids===[8001],'Only parent in adapter');
    $shape=ma_fulfil_shape($order);
    $products=[];$lines=[];
    foreach($shape['basket'] as $pid=>$qty){$products[]=['productId'=>$pid,'quantity'=>$qty];$lines[]=['productTitle'=>'MAUYI','quantity'=>$qty];}
    $address=['country'=>'NL','street'=>'Fictieve straat 1 ','city'=>'Teststad','zip'=>'1234 ZZ','phone'=>'0000'];
    $invoice=['orderNr'=>8001,'buyer'=>['email'=>$order->get_billing_email()],'merchant'=>['name'=>'Fictieve winkel'],'shippingAddress'=>$address,'billingAddress'=>$address,'items'=>$lines,'grandTotal'=>$order->get_total(),'currency'=>'EUR'];
    $payload=['invoice'=>$invoice,'orderItems'=>$products,'shippingGroup'=>$case==='express_swap'?'EXPRESS':'STANDARD'];
    if($case==='leak')$payload['invoice']['buyer']['answers']='no';
    if($case==='wrong_qty')$payload['orderItems'][0]['quantity']=10;
    if($case==='wrong_destination')$payload['invoice']['shippingAddress']['zip']='5678 ZZ';
    if($case==='refund_last')$order->refund=1;
    if($case==='withdraw_last')$withdrawn=true;
    $http=['method'=>'POST','body'=>$payload];
    $url='https://ds-api.selfnamed.com/orders';
    $result=apply_filters('pre_http_request',false,$http,$url);
    if(is_wp_error($result))return;
    ++$sent;
    if(!empty($GLOBALS['race']))$GLOBALS['wpdb']->db->exec('INSERT INTO test_supplier_attempts (id) VALUES (8001)');
    ensure_ma(is_wp_error(apply_filters('pre_http_request',false,$http,$url)),'Single use supplier permission');
    // Simulate overlapping delivery workers and a supplier timeout after accepting a request.
    mauyi_dispatch_reserved(8001);
    if($case==='vendor_timeout')throw new RuntimeException('Timeout');
    $order->update_meta_data('_selfnamed_order_id','SIM-8001');
    $order->update_meta_data('_selfnamed_order_status',$case==='vendor_reject'?'CANCELLED':'CONFIRMED');
}
require dirname(__DIR__).'/mu/mauyi-packs.php';
require dirname(__DIR__).'/mu/mauyi-sales-terms.php';
require dirname(__DIR__).'/mu/mauyi-fulfilment.php';
require dirname(__DIR__).'/mu/mauyi-autofulfil.php';
function setup_demo($p,$e,$plan,$scenario='ok'){
    global $wpdb,$flags,$case,$orders,$order,$paidOrder,$parts,$sent,$queue,$gets,$withdrawn;
    $case=$scenario;$withdrawn=false;
    $flags=[
        'ma_automatic_fulfilment'=>'yes','mauyi_selfnamed_dispatch_enabled'=>'yes',
        'mollie-payments-for-woocommerce_live_api_key'=>'live_local_fixture_not_a_key','woocommerce_ship_to_destination'=>'billing_only',
        'selfnamed_api_url'=>'https://ds-api.selfnamed.com',
    ];
    $wpdb=new AtomicJobs();$sent=0;$gets=0;$queue=[];
    $sum=mauyi_basket_total($p,$e);$split=$plan==='deposit';
    $order=new SampleSale(8001,0,$split?'partially-paid':'processing',$sum);
    $order->meta=['_mauyi_pack'=>$p,'_mauyi_extras'=>$e,'_mauyi_sale_plan'=>$plan,'_mauyi_sale_terms'=>ma_legal_shop()['version']];
    foreach(mauyi_basket($p,$e) as $sku=>$line)$order->lines[]=new SampleLine($sku,$line['quantity'],$line['unit']);
    $orders=[8001=>$order];
    $parts=[];
    if($split){
        $parts=[$orders[8002]=new SampleSale(8002,8001,'completed',$sum/2),$orders[8003]=new SampleSale(8003,8001,'pending',$sum/2)];
    }
    if($split){
        $parts[0]->meta['_awcdp_deposits_payment_type']='deposit';
        $parts[1]->meta['_awcdp_deposits_payment_type']=$scenario==='bad_part'?'deposit':'second_payment';
    }
    $paidOrder=$split?$parts[0]:$order;
    $paidOrder->meta['_mollie_payment_id']='tr_MA00000001';
}
setup_demo('single','none','deposit','no_adapter');
ma_auto_queue(8002);scheduled('ma_verify_and_reserve');
ensure_ma(!$sent && $order->get_meta('_ma_sale_issue')==='no_credit','No integration cannot spend money');
add_filter('ma_settled_receipt',static function($fallback,$id,$tr,$amount){
    global $case;
    if($case==='no_bank')return null;
    return ['order_id'=>$id,'transaction'=>$case==='wrong_tr'?'tr_unrelated':$tr,'gross'=>$amount,'net'=>$case==='short'?2489:($case==='overstated'?$amount+1:$amount-32),
        'currency'=>'EUR','status'=>$case==='uncleared'?'pending':'credited','reference'=>'bank-row-test'];
},10,4);
add_filter('ma_supplier_guaranteed_total',static function($unused,$shape){
    global $case;
    if($case==='no_quote')return null;
    $cost=748;
    foreach($shape['basket'] as $pid=>$qty)$cost+=([310278=>1310,314057=>970,314056=>1320][$pid])*$qty;
    $gross=(int)round($cost*1.21);
    return ['order_id'=>$shape['order_id'],'snapshot'=>$case==='stale_quote'?'changed':$shape['snapshot'],'all_in'=>$case!=='subtotal',
        'currency'=>'EUR','shipping'=>$case==='wrong_service'?'EXPRESS':'STANDARD','guaranteed'=>$case!=='estimate','total'=>$gross+($case==='new_price'?1:0),'expires'=>time()+($case==='expired'?20:240),
        'reference'=>'test-supplier-quote','available'=>$case!=='vendor_stock','delivery_deadline'=>time()+($case==='late'?31:7)*DAY_IN_SECONDS];
},10,2);
$total=0;
foreach(['single','duo','trio'] as $p)foreach(['none','milk','cream','both'] as $e)foreach(['deposit','full'] as $plan){
 setup_demo($p,$e,$plan);
 $before=$order->status;
 for($n=0;$n<8;$n++){
    do_action('woocommerce_payment_complete',$paidOrder->get_id());
    do_action('woocommerce_order_status_changed',$order->get_id());
 }
 ensure_ma(count($queue)===1,'One reserved check scheduled on repeated events');
 for($n=0;$n<6;$n++)scheduled('ma_verify_and_reserve');
 $expected=mauyi_basket_total($p,$e)*($plan==='full'?100:50)-32;
 $row=$wpdb->row();
 ensure_ma($row->state==='reserved'&&$row->received_cents===$expected&&$row->cost_cents<=$expected&&count($queue)===1,'Automatic reservation '.$p.' '.$e.' '.$plan);
 if($p==='single'&&$e==='none'&&$plan==='deposit')ensure_ma($row->cost_cents===2490&&$row->received_cents===2568,'Exact 78 cent headroom');
 ensure_ma(is_wp_error(mauyi_job_transition(8001,'reserve',[])),'No competing manual flow');
 for($n=0;$n<5;$n++)scheduled('mauyi_dispatch_reserved');
 ensure_ma($wpdb->row()->state==='ordered'&&$wpdb->row()->supplier_ref==='SIM-8001'&&$sent===1,'Single positive dispatch '.$p.' '.$e.' '.$plan);
 ensure_ma($order->status===$before&&$order->get_meta('_mauyi_sale_plan')===$plan&&!$order->get_meta('_ma_sale_issue'),'Never modify payment choice or status');
 if($parts){
    $parts[1]->status='completed';$order->status='processing';do_action('woocommerce_payment_complete',8003);scheduled('ma_verify_and_reserve');scheduled('mauyi_dispatch_reserved');
    ensure_ma($sent===1,'Second charge is not a second order');
 }
 $order->meta['_selfnamed_order_status']='SHIPPED';$order->meta['selfnamed_order_tracking_numbers']='SYNTHETIC-TRACKING';
 do_action('woocommerce_after_order_object_save',$order);do_action('woocommerce_after_order_object_save',$order);
 ensure_ma($wpdb->row()->state==='shipped'&&count(array_filter($order->notes,static fn($n)=>$n[1]))===1,'Tracking once');
 $total++;
}
echo "PASS $total/24 · 12 selections × half or full. Each has one synthetic supplier POST and one tracking notice, even after 16 payment events, concurrent workers and the second installment.\n";
$stops=['shipping_unknown','added_shipping','bad_part','wrong_service','pending','timeout_get','wrong_id','dollars','wrong_amount','test_payment','chargeback','mollie_refund','wc_refund','child_refund','unpaid_child','no_bank','wrong_tr','short','overstated','uncleared','no_quote','stale_quote','subtotal','estimate','expired','no_stock','vendor_stock','late','setup','address','already','withdrawn','closed','shop_off','test_order','failed','duplicate_payment','testmode'];
foreach($stops as $stop){
    setup_demo('single','none','deposit',$stop);
    if($stop==='wc_refund')$order->refund=1;
    if($stop==='child_refund')$paidOrder->refund=1;
    if($stop==='unpaid_child')$paidOrder->status='pending';
    if($stop==='failed')$order->status='failed';
    if($stop==='closed')$flags['mauyi_selfnamed_dispatch_enabled']='no';
    if($stop==='testmode')$flags['ma_automatic_fulfilment']='no';
    if($stop==='test_order')$order->meta['_mauyi_testorder']='yes';
    if($stop==='already')$order->meta['_selfnamed_order_id']='old';
    if($stop==='duplicate_payment')$flags['ma_tr_owner_'.hash('sha256','tr_MA00000001')]='8000';
    ma_auto_queue(8002);scheduled('ma_verify_and_reserve');scheduled('mauyi_dispatch_reserved');
    ensure_ma($sent===0&&(!$wpdb->row()||$wpdb->row()->state==='waiting'),'Blocked '.$stop);
    if($stop==='short')ensure_ma($order->get_meta('_ma_sale_issue')==='short','One cent short');
}
echo 'PASS '.count($stops)." guards before ordering. Unknown payment, one cent short, missing/expired estimate, paused shop, refund, duplicate, prior shipment and other exceptions blocked.\n";
$late=['express_swap','new_price','withdrawn','new_address','refund_last','withdraw_last','leak','wrong_qty','wrong_destination','vendor_timeout','vendor_reject','expired','chargeback','short','late','no_stock','paused'];
foreach($late as $s){
    setup_demo('single','none','deposit');
    ma_auto_queue(8002);scheduled('ma_verify_and_reserve');
    ensure_ma($wpdb->row()->state==='reserved','Prepare late issue');
    $case=$s;
    if($s==='new_address')$order->shipping=['address_1'=>'Andere straat 2']+$order->get_address('billing');
    if($s==='paused')$flags['ma_automatic_fulfilment']='no';
    for($i=0;$i<5;$i++){scheduled('mauyi_dispatch_reserved');ma_auto_queue(8002);scheduled('ma_verify_and_reserve');}
    if($s==='vendor_timeout'||$s==='vendor_reject'){
        ensure_ma($sent===1&&$wpdb->row()->state==='attempted'&&$order->get_meta('_ma_sale_issue')==='uncertain','Uncertain submission must never retry');
    }else ensure_ma($sent===0&&$wpdb->row()->state!=='ordered','Late guard '.$s);
}
setup_demo('single','none','deposit','uncleared');
ma_auto_queue(8002);scheduled('ma_verify_and_reserve');ensure_ma(!$sent,'Wait for funds');
ensure_ma(!get_option('ma_order_attention_8001'),'Clearing delay must not demand intervention');
$case='ok';do_action('ma_sale_bank_credited',8001);scheduled('ma_verify_and_reserve');scheduled('mauyi_dispatch_reserved');
ensure_ma($sent===1&&$wpdb->row()->state==='ordered','Bank confirmation resumes automatically');
echo 'PASS '.count($late)." checks between reservation and attempted submission. Delayed bank credit resumes once. No external API, mail, payment, vendor order or delivery.\n";

setup_demo('single','none','deposit');
$paidOrder->status='failed';
do_action('woocommerce_order_status_changed',8002);
ensure_ma(get_option('ma_order_attention_8001')==='payment'&&!$sent,'Exception for failed child payment');
$paidOrder->status='completed';
do_action('woocommerce_payment_complete',8002);
scheduled('ma_verify_and_reserve');scheduled('mauyi_dispatch_reserved');
ensure_ma(!get_option('ma_order_attention_8001')&&$sent===1,'Resolved issue removed after one successful request');
echo "PASS Payment failure appears once on the parent. Waiting for transfer needs no intervention. A confirmed transfer clears the exception.\n";

// Multiple OS processes using different connections to the same file.
// The only possible "POST" is a row in test_supplier_attempts.
if(function_exists('pcntl_fork')){
    setup_demo('single','none','deposit');
    ma_auto_queue(8002);
    $path=tempnam(sys_get_temp_dir(),'ma-race-');
    try{
        $wpdb=new AtomicJobs($path,true);
        ma_auto_queue(8002);
        ma_verify_and_reserve(8001);
        ensure_ma($wpdb->row()->state==='reserved','Prepare shared reservation');
        $wpdb=null;
        $children=[];$ready=microtime(true)+0.25;
        for($i=0;$i<12;$i++){
            $pid=pcntl_fork();
            if($pid===-1)throw new RuntimeException('fork unavailable');
            if($pid===0){
                $GLOBALS['race']=true;
                $wpdb=new AtomicJobs($path,false);
                while(microtime(true)<$ready)usleep(250);
                for($attempt=0;$attempt<2;$attempt++)mauyi_dispatch_reserved(8001);
                exit(0);
            }
            $children[]=$pid;
        }
        foreach($children as $pid){
            pcntl_waitpid($pid,$status);
            ensure_ma(pcntl_wifexited($status)&&pcntl_wexitstatus($status)===0,'All workers completed');
        }
        $wpdb=new AtomicJobs($path,false);
        $attempts=(int)$wpdb->db->query('SELECT COUNT(*) FROM test_supplier_attempts')->fetchColumn();
        ensure_ma($wpdb->row()->state==='ordered'&&$attempts===1,'Twelve concurrent workers, one post');
        echo "PASS 12 independent PHP workers, 24 dispatch calls, 1 synthetic supplier request, 1 reference.\n";
    }finally{
        $wpdb=null;
        if(file_exists($path))unlink($path);
    }
}
// Current checkout accepts one total. Legacy partial-payment tests above remain for historic receipts.
setup_demo('single','none','full');
$allow=['mollie_wc_gateway_ideal'=>(object)['enabled'=>'yes'],'mollie_wc_gateway_billink'=>(object)['enabled'=>'yes'],'unsupported'=>(object)['enabled'=>'yes']];
ensure_ma(count(ma_single_allowed_methods($allow))===2,'Only approved methods');
ensure_ma(!ma_single_allowed_methods(array_slice($allow,0,1)),'No forced full prepayment');
$flags['mollie_wc_gateway_billink_settings']=['payment_surcharge'=>'fixed'];
ensure_ma(!ma_single_allowed_methods($allow),'No unexpected surcharge');
unset($flags['mollie_wc_gateway_billink_settings']);
ensure_ma(!ma_single_allowed_methods($allow,$order),'No already paid retry');
$order->status='failed';
ensure_ma(count(ma_single_allowed_methods($allow,$order))===2,'Retry on original failed sale');
foreach(['_mauyi_testorder'=>'yes','_mauyi_sale_plan'=>'deposit','_selfnamed_order_id'=>21,'_mollie_authorized'=>'1','_awcdp_deposits_order_has_deposit'=>'yes']as $key=>$bad){
    $was=$order->get_meta($key);$order->meta[$key]=$bad;
    ensure_ma(!ma_single_allowed_methods($allow,$order),'Refuse retry '.$key);
    $order->meta[$key]=$was;
}
$withdrawn=true;
ensure_ma(!ma_single_allowed_methods($allow,$order),'No retry after cancellation');
echo "PASS methods, unavailable pay-later, surcharge, original order retry, already paid, legacy, authorization, withdrawal and duplicate protection.\n";

}
