<?php
/** php -n woocommerce/tests/availability-local.php
 * Isolated fixtures, actual MAUYI REST callback, readiness, stock and pack code.
 * No site bootstrap, credentials, network, jobs, payments or supplier orders.
 */
namespace Selfnamed\Model {
    class Setup { public function is_ready() { return $GLOBALS['supplier_ready']; } }
    class Orders_Sync {}
}
namespace {
if (PHP_SAPI !== 'cli' || defined('ABSPATH')) exit(1);
define('ABSPATH',__DIR__.'/');
error_reporting(E_ALL);
set_error_handler(static function ($code,$message) { throw new RuntimeException($message); });
$checks = 0;
function check($ok,$label) {
    if (!$ok) throw new RuntimeException($label);
    ++$GLOBALS['checks'];
}
function add_action($hook,$fn,$priority=10,$args=1) { $GLOBALS['hooks'][$hook][$priority][] = $fn; }
function add_filter(...$args) { add_action(...$args); }
function apply_filters($hook,$value,...$args) {
    $actions = $GLOBALS['hooks'][$hook] ?? [];
    ksort($actions);
    foreach ($actions as $callbacks) foreach ($callbacks as $callback) $value = $callback($value,...$args);
    return $value;
}
function register_rest_route($prefix,$name,$settings) { $GLOBALS['routes'][$prefix.$name] = $settings; }
function has_filter($name) { return $name !== $GLOBALS['missing']; }
function doing_action() { return false; }
function ma_legal_current() { return $GLOBALS['legal']; }
function ma_has_withdrawal() { return false; }
function ma_withdraw_limit() { return $GLOBALS['returns']; }
function mauyi_reminder_available() { return $GLOBALS['reminders']; }
function as_enqueue_async_action() { throw new RuntimeException('Unexpected background job'); }
function get_option($key,$default=false) { return $GLOBALS['options'][$key] ?? $default; }
function wp_get_environment_type() { return $GLOBALS['environment']; }
function WC() { return $GLOBALS['woo']; }
function wc_get_product_id_by_sku($sku) { return $GLOBALS['ids'][$sku] ?? 0; }
function wc_get_product($id) { return $GLOBALS['catalog'][$id] ?? false; }
function wc_add_notice($message,$type) { $GLOBALS['notices'][] = $type; }
function wc_get_held_stock_quantity($product) {
    ++$product->lookups;
    if ($product->held === 'throw') throw new RuntimeException('Simulated stock lookup failed');
    return $product->held;
}
class DemoWoo {
    public $cart = null;
    public function payment_gateways() {
        return new class {
            public function payment_gateways() { return $GLOBALS['gateways']; }
        };
    }
}
class DemoProduct {
    public $held=0, $lookups=0, $status='publish', $stock_status='instock', $allowed=true;
    public $managed=true, $backorders=false, $price;
    public function __construct(public $sku,public $units,public $supplier,public $regular) { $this->price=$regular; }
    public function get_sku() { return $this->sku; }
    public function get_meta($key) { return $key === '_selfnamed_product_id' ? $this->supplier : null; }
    public function get_regular_price() { return $this->regular; }
    public function get_price() { return $this->price; }
    public function set_price($price) { $this->price=$price; }
    public function get_status() { return $this->status; }
    public function is_purchasable() { return apply_filters('woocommerce_is_purchasable',$this->allowed,$this); }
    public function is_in_stock() { return $this->stock_status !== 'outofstock'; }
    public function get_stock_status() { return $this->stock_status; }
    public function get_stock_quantity() { return $this->units; }
    public function managing_stock() { return $this->managed; }
    public function has_enough_stock($n) { return !$this->managed || $this->backorders || $this->units >= $n; }
    public function is_on_backorder($n) { return $this->stock_status==='onbackorder' || ($this->managed && $this->backorders && $this->units < $n); }
}
class DemoCart {
    public $items=[];
    public function get_cart() { return $this->items; }
    public function get_cart_contents() { return $this->items; }
    public function get_removed_cart_contents() { return []; }
    public function set_removed_cart_contents($items) {}
    public function set_cart_contents($items) { $this->items=$items; }
    public function remove_cart_item($id) { unset($this->items[$id]); }
    public function calculate_totals() {
        foreach ($this->items as &$row) {
            $row['line_total']=$row['data']->get_price()*$row['quantity'];
            $row['line_tax']=0;
        }
    }
    public function get_total($context='view') { return array_sum(array_column($this->items,'line_total')); }
    public function add_to_cart($id,$qty,$variation,$attributes,$data) {
        $this->items[$id] = apply_filters('woocommerce_add_cart_item',$data+['product_id'=>$id,'data'=>wc_get_product($id),'quantity'=>$qty]);
        return true;
    }
}
require dirname(__DIR__).'/mu/mauyi-packs.php';
require dirname(__DIR__).'/mu/mauyi-autofulfil.php';
require dirname(__DIR__).'/mu/mauyi-pilot.php';
foreach ($hooks['rest_api_init'][10] as $register) $register();
$route = $routes['mauyi/v1/availability'];
check($route['methods']==='GET' && $route['permission_callback']==='__return_true','Read-only public route');
function fixture($count=3,$milk=1,$cream=1) {
    $GLOBALS['environment']='production'; // Synthetic settings exist only in this PHP process.
    $GLOBALS['woo']=new DemoWoo();
    $GLOBALS['options']=[
        'mauyi_sales_open'=>'yes','mollie-payments-for-woocommerce_test_mode_enabled'=>'no',
        'mollie-payments-for-woocommerce_live_api_key'=>'live_'.'synthetic',
        'ma_automatic_fulfilment'=>'yes','mauyi_selfnamed_dispatch_enabled'=>'yes',
    ];
    $GLOBALS['gateways']=['mollie_wc_gateway_ideal'=>(object)['enabled'=>'yes'],'mollie_wc_gateway_billink'=>(object)['enabled'=>'yes']];
    $GLOBALS['missing']='';
    $GLOBALS['legal']=$GLOBALS['returns']=$GLOBALS['reminders']=$GLOBALS['supplier_ready']=true;
    $GLOBALS['ids']=['MAU-JELLY-30'=>1,'MAU-MILK-190'=>2,'MAU-DAY-50'=>3];
    $GLOBALS['catalog']=[
        1=>new DemoProduct('MAU-JELLY-30',$count,310278,52),
        2=>new DemoProduct('MAU-MILK-190',$milk,314057,26),
        3=>new DemoProduct('MAU-DAY-50',$cream,314056,36),
    ];
}
function expect_map($count,$milk=true,$cream=true) {
    $before=WC()->cart ? WC()->cart->items : null;
    $response = ($GLOBALS['route']['callback'])();
    $expected=[];
    foreach (['single'=>1,'duo'=>2,'trio'=>3] as $pack=>$n) {
        foreach (['none','milk','cream','both'] as $x) {
            $expected[$pack.'-'.$x] = $n <= $count && ($milk || !in_array($x,['milk','both'],true))
                && ($cream || !in_array($x,['cream','both'],true));
        }
    }
    check($response===['sales'=>$count>0,'reminders'=>$count>0 && $GLOBALS['reminders'],
        'withdrawals'=>$GLOBALS['returns'],'offers'=>$expected],'Unexpected public payload '.json_encode($response));
    check((WC()->cart ? WC()->cart->items : null) === $before,'Read must leave the cart intact');
    check(!isset($GLOBALS['mauyi_preview_product']) && !isset($GLOBALS['mauyi_setting_pack']),'No leaked cart context');
    return $expected;
}
foreach ([0,1,2,3] as $count) foreach ([0,1] as $milk) foreach ([0,1] as $cream) {
    fixture($count,$milk,$cream);
    $expected = expect_map($count,$milk,$cream);
    foreach ($catalog as $item) check($item->lookups<=1,'One reservation read per SKU');
    check(!$catalog[2]->is_purchasable() && !$catalog[3]->is_purchasable(),'No standalone companions');
    WC()->cart = new DemoCart();
    foreach ($expected as $key=>$available) {
        [$pack,$extra]=explode('-',$key);
        $old=WC()->cart->items;
        check(mauyi_set_jelly_pack(1,$pack,'full',$extra)===$available,'Availability/cart mismatch '.$key);
        check($available ? mauyi_cart_matches() : WC()->cart->items===$old,'No partial cart on failure');
    }
    expect_map($count,$milk,$cream);
}
foreach (['staging','local','development'] as $mode) { fixture();$environment=$mode;expect_map(0); }
foreach (['ma_settled_receipt','ma_supplier_guaranteed_total','ma_invoice_prepaid_receipt'] as $filter) {
    fixture();$missing=$filter;expect_map(0);
}
foreach (['mauyi_sales_open','ma_automatic_fulfilment','mauyi_selfnamed_dispatch_enabled',
    'mollie-payments-for-woocommerce_live_api_key','mollie-payments-for-woocommerce_test_mode_enabled'] as $key) {
    fixture();unset($options[$key]);expect_map(0);
}
foreach (['legal','returns','supplier_ready'] as $k) { fixture();$GLOBALS[$k]=false;expect_map(0); }
foreach (['mollie_wc_gateway_ideal','mollie_wc_gateway_billink'] as $provider) {
    fixture();unset($gateways[$provider]);expect_map(0);
}
fixture();$reminders=false;expect_map(3);
fixture();$catalog[1]->held=1;$catalog[3]->held=1;expect_map(2,true,false);
fixture();$catalog[1]->held=3;expect_map(0);
fixture();$catalog[2]->backorders=true;$catalog[2]->units=0;expect_map(3,false,true);
fixture();$catalog[1]->backorders=true;$catalog[1]->units=1;expect_map(1);
fixture();$catalog[1]->managed=false;$catalog[1]->units=null;expect_map(3);
fixture();unset($catalog[3]);expect_map(3,true,false);
foreach ([['sku','UNMAPPED'],['status','draft'],['stock_status','outofstock'],['stock_status','onbackorder'],
    ['regular',25.99],['supplier',1],['allowed',false],['units',null],['held','throw'],['held',-1],['held',null]] as [$field,$value]) {
    fixture();$catalog[2]->$field=$value;expect_map(3,false,true);
}
fixture();WC()->cart=new DemoCart();
check(mauyi_set_jelly_pack(1,'single','full','milk'),'Initial choice');
expect_map(3);
$old=WC()->cart->items;
$catalog[3]->held=1;
check(!mauyi_set_jelly_pack(1,'duo','full','both'),'Stale offer rejected');
foreach ([[null,'none'],['trio',[]],['quad','milk'],['single','unknown']] as [$p,$x]) {
    check(!mauyi_set_jelly_pack(1,$p,'full',$x),'Invalid choice');
}
check(!mauyi_set_jelly_pack(1,'duo','deposit','none') && WC()->cart->items===$old,'No split payments, old cart preserved');
$_POST=['mauyi_plan'=>'full','mauyi_choice'=>'single','mauyi_edit_extras'=>'yes','mauyi_milk'=>'yes'];
$notices=[];
mauyi_validate_pack();
check($notices===[],'Unchanged valid selection');
$catalog[2]->held=1;
mauyi_validate_pack();
check($notices===['error'],'Stock reserved after adding to cart');
$catalog[2]->held='throw';
check(!mauyi_set_jelly_pack(1,'duo','full','milk') && WC()->cart->items===$old,'Read failure leaves cart intact');
mauyi_validate_pack();
check($notices===['error','error'],'Reservation lookup failed before checkout');
echo "PASS $checks isolated checks including 16 stock states × 12 combinations, real MAUYI REST callback and cart rules.\n";
}
