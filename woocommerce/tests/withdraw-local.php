<?php
/** Local-only regression test for the sales terms, customer withdrawal and one-time receipt.
 * CLI: php woocommerce/tests/withdraw-local.php
 * Optional UI fixture: MAUYI_TEST_ROUTER=1 php -S 127.0.0.1:4162 woocommerce/tests/withdraw-local.php
 */
if(defined('ABSPATH')|| !in_array(PHP_SAPI,['cli','cli-server'],true))exit(1);
$server=PHP_SAPI==='cli-server';
if($server&&(getenv('MAUYI_TEST_ROUTER')!=='1'||($_SERVER['REMOTE_ADDR']??'')!=='127.0.0.1'))exit(1);
define('ABSPATH',__DIR__.'/');
define('MAUYI_WITHDRAW_FIXTURE',true);
function add_action(...$args){$GLOBALS['test_hooks'][$args[0]][]=$args[1];}
function add_filter(...$args){add_action(...$args);}
function wc_get_order($id){return $id===9001?$GLOBALS['example']:false;}
function wp_get_environment_type(){return 'local';}
function get_option($key,$default=null){return $key==='ma_withdraw_schema'?'1':$default;}
function wp_salt($scope){return 'local-example-synthetic';}
function is_email($input){return (bool)filter_var($input,FILTER_VALIDATE_EMAIL);}
function wp_json_encode($v){return json_encode($v);}
function esc_html($s){return htmlspecialchars($s,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
function ma_assert($test,$reason){if(!$test)throw new RuntimeException($reason);}
function mauyi_mail_transport_ready(){return true;}
function mauyi_current_line(){return ['awcdp_deposit'=>['enable'=>!empty($GLOBALS['old_split'])]];}
function wp_mail($to,$subject,$message,$headers){
    if($to!=='voorbeeld@example.invalid')throw new RuntimeException('Prohibited destination');
    ma_assert(ma_is_withdraw_receipt(compact('to','subject','message')),'Scoped receipt guard');
    ma_assert(!ma_is_withdraw_receipt(['to'=>'another@example.invalid','subject'=>$subject,'message'=>$message]),'Address injection');
    global $wpdb;
    $wpdb->db->exec('INSERT INTO mail_stub (id) VALUES (1)');
    return !$GLOBALS['outage'];
}
class WP_Error{function __construct(public $code,public $message,public $data){}}
class DemoRequest{function __construct(public $data){}function get_json_params(){return $this->data;}}
class DemoParent{
    public $meta=[];
    public $notes=[];
    function get_billing_email(){return 'voorbeeld@example.invalid';}
    function get_parent_id(){return 0;}
    function get_type(){return 'shop_order';}
    function get_meta($k){return $this->meta[$k]??'';}
    function get_id(){return 9001;}
    function add_order_note($text,$public=false){ma_assert(!$public,'No accidental customer note');$this->notes[]=$text;}
    function update_meta_data($k,$v){$this->meta[$k]=$v;}
}
class TestDB{
    public $db;
    public $prefix='test_';
    function __construct($path){
        $this->db=new PDO('sqlite:'.$path);
        $this->db->exec('CREATE TABLE IF NOT EXISTS test_mauyi_herroeping(reference TEXT PRIMARY KEY,order_id INTEGER,received INTEGER,declaration TEXT,state TEXT);CREATE TABLE IF NOT EXISTS mail_stub(id INTEGER)');
    }
    function prepare($sql,...$args){return [$sql,$args];}
    function statement($spec){
        [$sql,$args]=$spec;
        $sql=str_replace(['%s','%d',' ON DUPLICATE KEY UPDATE reference=reference'],['?','?',' ON CONFLICT(reference) DO NOTHING'],$sql);
        $stmt=$this->db->prepare($sql);$stmt->execute($args);return $stmt;
    }
    function query($s){return $this->statement($s)->rowCount();}
    function get_var($s){return $this->statement($s)->fetchColumn();}
    function get_row($s){return $this->statement($s)->fetchObject();}
    function update($t,$data,$where){
        $sql="UPDATE $t SET state=? WHERE reference=? AND state=?";
        return $this->query([$sql,[$data['state'],$where['reference'],$where['state']]]);
    }
    function mails(){return (int)$this->db->query('SELECT COUNT(*) FROM mail_stub')->fetchColumn();}
}
require dirname(__DIR__).'/mu/mauyi-sales-terms.php';
require dirname(__DIR__).'/mu/mauyi-withdraw.php';
$example=new DemoParent();
$wpdb=new TestDB($server?sys_get_temp_dir().'/ma-fictief-'.getmypid().'.sqlite':':memory:');
$outage=false;
if($server){
    header('Content-Type: application/json');header('Cache-Control: no-store');
    $path=parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
    if($path==='/wp-json/mauyi/v1/availability'){echo '{"sales":true,"reminders":false}';return;}
    if($path==='/wp-json/mauyi/v1/flow'){echo '{"ok":true}';return;}
    if($path==='/wp-json/mauyi/v1/withdraw'&&$_SERVER['REQUEST_METHOD']==='POST'){
        $input=json_decode(file_get_contents('php://input'),true);
        if(!is_array($input)||!str_ends_with($input['email']??'','.invalid')){http_response_code(400);echo '{"ok":false}';return;}
        $outage=($input['name']??'')==='Proefstoring';
        $r=ma_withdraw_submit(new DemoRequest($input));
        if($r instanceof WP_Error)http_response_code($r->data['status']);
        echo json_encode($r);return;
    }
    if($path==='/start/'&&$_SERVER['REQUEST_METHOD']==='POST'){
        if(($_POST['plan']??'')!=='full'||($_POST['pack']??'')!=='single'||($_POST['extras']??'')!=='none'){
            http_response_code(400);echo '{"ok":false}';return;
        }
        header('Content-Type: text/html; charset=UTF-8');
        echo '<html lang="nl"><meta name="viewport" content="width=device-width, initial-scale=1"><h1>Lokale kassaproef</h1><p>Jelly Serum · 30 ml · €52</p><p>Eén betaling van €52</p>';
        ma_pre_order_info();echo '</html>';return;
    }
    http_response_code(404);echo '{"ok":false}';return;
}
ma_assert(ma_legal_current(),'Terms and return address');
$old_split=true;$rejected=false;
try{foreach($test_hooks['woocommerce_checkout_create_order'] as $hook)$hook($example);}catch(Exception $e){$rejected=str_contains($e->getMessage(),'niets afgeschreven');}
ma_assert($rejected,'Old deposit intent must never become a full order');
$old_split=false;
foreach($test_hooks['woocommerce_checkout_create_order'] as $hook)$hook($example);
ma_assert($example->get_meta('_mauyi_sale_plan')==='full','New orders always pay once');
foreach(['awcdp_deposit_paid','customer_processing_order','customer_on_hold_order','customer_completed_order','customer_invoice'] as $kind){
    $files=ma_sale_attachments([],$kind,$example);
    ma_assert(count($files)===1&&hash_file('sha256',$files[0])===hash_file('sha256',dirname(__DIR__,2).'/public/verkoopvoorwaarden.txt'),'Same terms on receipt and purchase');
    foreach([true,false] as $plain){
        ob_start();ma_sale_email_legal($example,false,$plain,(object)['id'=>$kind]);$body=ob_get_clean();
        foreach(['Clamz','mauyi.nl/herroepen','14 dagen','Selfnamed',ma_legal_shop()['returnAddress'],ma_legal_shop()['vat']] as $term)ma_assert(str_contains($body,$term),'Required content in confirmation');
    }
}
ma_assert(!ma_sale_attachments([],'new_order',$example),'Admin untouched');
ma_assert(ma_terms_path('../../outside')==='','Only legal document IDs');
ma_assert(!ma_has_withdrawal(9001),'No withdrawal at start');
$input=['name'=>'Robin Voorbeeld','order'=>'#9001','email'=>'voorbeeld@example.invalid','items'=>'','key'=>str_repeat('a',32)];
$r=ma_withdraw_submit(new DemoRequest($input));
ma_assert($r['ok']&&str_contains($r['text'],'Hele bestelling')&&str_contains($r['text'],$r['stamp'])&&$wpdb->mails()===1&&ma_has_withdrawal(9001),'Immediate receipt, one email and stop');
for($i=0;$i<12;$i++){
    $repeat=ma_withdraw_submit(new DemoRequest($input));
    ma_assert($repeat===$r&&$wpdb->mails()===1&&count($example->notes)===1,'Retry');
}
ma_assert(!ma_is_withdraw_receipt(['to'=>'example@example.invalid']),'Transport exception cleared');
$missing=ma_withdraw_submit(new DemoRequest(['order'=>'Onbekend nummer','email'=>'anders@example.invalid']+$input));
ma_assert($missing['ok']&&!str_contains($missing['text'],'voorbeeld@example.invalid')&&$wpdb->mails()===1,'Unmatched receipt for manual review without disclosure');
$fake=ma_withdraw_submit(new DemoRequest(['email'=>'anders@example.invalid']+$input));
ma_assert($fake['ok']&&!str_contains($fake['text'],'voorbeeld@example.invalid')&&$wpdb->mails()===1,'No order disclosure');
$outage=true;
$partial=ma_withdraw_submit(new DemoRequest(['items'=>'1 × reinigingsmelk','key'=>str_repeat('b',32)]+$input));
ma_assert($partial['ok']&&str_contains($partial['text'],'1 × reinigingsmelk')&&$wpdb->mails()===2,'Mail outage never eats submitted declaration');
ma_assert($wpdb->db->query("SELECT COUNT(*) FROM test_mauyi_herroeping WHERE state='review'")->fetchColumn()===3,'Visible review queue');
foreach([['name'=>' '],['email'=>"f@example.invalid\nBcc: other"],['order'=>[]],['key'=>'no'],['items'=>str_repeat('x',161)],['unexpected'=>1]] as $bad){
    ma_assert(ma_withdraw_submit(new DemoRequest($bad+$input)) instanceof WP_Error,'Reject malformed input');
}
echo "PASS · terms attachment & matching digest for 5 email types, HTML & text. Withdrawal receipt and hold, 12 retries, 2 unmatched, 1 part-return with SMTP outage, 6 invalid inputs. No outgoing requests or real mail.\n";
