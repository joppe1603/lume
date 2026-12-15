<?php
/** Standalone order coverage tests. Run with php woocommerce/tests/coverage.php, outside WordPress. */
if (PHP_SAPI !== 'cli' || defined('ABSPATH')) exit(1);
define('ABSPATH', __DIR__ . '/');
function add_action(...$ignored) {}
function add_filter(...$ignored) {}
function current_time(...$args) {return '2026-12-15 12:00:00';}
function absint($value) {return abs((int) $value);}
function sanitize_text_field($value) {return trim(strip_tags((string) $value));}
function mauyi_is_open() {return false;}
function get_option($key) {return 'no';}
function as_enqueue_async_action(...$args) {$GLOBALS['queued']++;}
function wc_get_orders($options) {return $GLOBALS['parts'];}
function wc_get_order($id) {return $GLOBALS['sample'];}
function is_wp_error($thing) {return $thing instanceof WP_Error;}
class WP_Error {
    public function __construct(public $code, public $message) {}
}
class MauyiExampleOrder {
    public function __construct(public $status='partially-paid', public $total=52, public $refunded=0, public $parent=0, public $qty=1, public $pack='') {}
    public function get_id() {return 100;}
    public function get_type() {return 'shop_order';}
    public function get_currency() {return 'EUR';}
    public function get_items() {return [$this];}
    public function get_product() {return $this;}
    public function get_quantity() {return $this->qty;}
    public function get_total_tax() {return 0;}
    public function get_sku() {return 'MAU-JELLY-30';}
    public function get_meta($key) {return ['_selfnamed_product_id'=>'310278','_mauyi_testorder'=>'yes','_mauyi_pack'=>$this->pack][$key] ?? '';}
    public function get_total() {return $this->total;}
    public function get_parent_id() {return $this->parent;}
    public function get_total_refunded() {return $this->refunded;}
    public function has_status($statuses) {return in_array($this->status, (array) $statuses, true);}
    public function get_edit_order_url() {return 'https://example.invalid/order';}
}
class MauyiExampleStorage {
    public $prefix='test_';
    public $record;
    public function prepare($sql, ...$args) {return $sql;}
    public function get_row($sql) {return clone $this->record;}
    public function update($table, $changes, $condition) {
        foreach ($condition as $key=>$wanted) if ($this->record->$key !== $wanted) return 0;
        foreach ($changes as $key=>$value) $this->record->$key = $value;
        return 1;
    }
}
require dirname(__DIR__) . '/mu/mauyi-packs.php';
require dirname(__DIR__) . '/mu/mauyi-flow.php';
require dirname(__DIR__) . '/mu/mauyi-fulfilment.php';
$wpdb = new MauyiExampleStorage();
$wpdb->record = (object) [
    'order_id'=>100, 'state'=>'waiting', 'rehearsal'=>1, 'received_cents'=>0, 'cost_cents'=>0,
    'evidence'=>'', 'supplier_ref'=>'', 'tracking'=>'',
];
$queued = 0;
$sample = new MauyiExampleOrder();
$paid = new MauyiExampleOrder('completed', 26, 0, 100);
$due = new MauyiExampleOrder('pending', 26, 0, 100);
$parts = [$paid, $due];
$assessment = ['received'=>'25,68', 'cost'=>'24.90', 'evidence'=>'PROEF'];
$check = static function ($condition, $why) {
    if (!$condition) throw new RuntimeException($why);
};
$check(mauyi_money_cents('26.0') === 2600 && mauyi_money_cents('26.111') === 0, 'Cent parsing');
$check(mauyi_collected_cents($sample) === 2600, 'Ignore unpaid part');
$check(mauyi_job_transition(100, 'assess', ['received'=>'26.01'] + $assessment)->code === 'amount', 'Overstated receipt');
$check(mauyi_job_transition(100, 'assess', ['cost'=>'25,69'] + $assessment) === 'held', 'One cent short');
$check(mauyi_job_transition(100, 'reserve', $assessment)->code === 'funds', 'No release with a shortfall');
$check(mauyi_job_transition(100, 'assess', $assessment) === 'ready', 'Funds clear');
$check($wpdb->record->received_cents - $wpdb->record->cost_cents === 78, 'Amount left');
foreach (['cost'=>'24,92', 'received'=>'25,59', 'evidence'=>'OTHER'] as $key=>$changed) {
    $check(mauyi_job_transition(100, 'reserve', [$key=>$changed] + $assessment)->code === 'assessment', 'Edited ' . $key);
}
$paid->refunded = 1.50;
$check(mauyi_collected_cents($sample) === 2450, 'Deduct refund');
$check(mauyi_job_transition(100, 'reserve', $assessment)->code === 'funds', 'Recheck child refund at reservation');
$paid->refunded = 0;
$check(mauyi_job_transition(100, 'reserve', $assessment) === 'reserved', 'Reserve');
$check(mauyi_job_transition(100, 'reserve', $assessment)->code === 'state' && $queued === 1, 'No duplicate');
$paid->refunded = 1.50;
mauyi_dispatch_reserved(100);
$check($wpdb->record->state === 'reserved', 'Recheck child refund at dispatch');
$paid->refunded = 0;
mauyi_dispatch_reserved(100);
$check($wpdb->record->state === 'ordered' && $wpdb->record->supplier_ref === 'TEST-SIM-100', 'Simulation');
$sample->status = 'processing';
$due->status = 'completed';
$check(mauyi_collected_cents($sample) === 5200, 'Both payments received');
$paid->status = 'refunded';
$check(mauyi_collected_cents($sample) === 2600, 'Refunded partial payment on processed order');
$parts = [];
$check(mauyi_collected_cents($sample) === 5200, 'Single payment');
$check(mauyi_job_transition(100, 'shipped', ['tracking'=>'Proef']) === 'shipped', 'Simulated shipping');
$check(mauyi_job_transition(100, 'delivered', []) === 'delivered', 'Simulated delivery');
$check($queued === 1, 'At most one queued order');
$single = $sample;
$sample = new MauyiExampleOrder('partially-paid',94,0,0,2,'duo');
$parts = [new MauyiExampleOrder('completed',47,0,100), new MauyiExampleOrder('pending',47,0,100)];
$check(mauyi_fulfilment_order(100) === $sample && mauyi_collected_cents($sample) === 4700, 'Duo and paid part');
$check(!mauyi_verified_coverage((object)['received_cents'=>4668,'cost_cents'=>4669,'evidence'=>'PROEF'],4700), 'Duo shortfall');
$check(mauyi_verified_coverage((object)['received_cents'=>4668,'cost_cents'=>4075,'evidence'=>'PROEF'],4700), 'Duo funds');
$check(!array_filter(mauyi_pack_results([$sample])), 'Test excluded from purchases');
$duoOrder = new class('partially-paid',94,0,0,2,'duo') extends MauyiExampleOrder {
    public $via = 'lancering-a-single-none';
    public function get_meta($key) {return ['_mauyi_pack'=>'duo', '_mauyi_first_pack'=>'single','_mauyi_herkomst'=>$this->via][$key] ?? '';}
};
$change = mauyi_pack_results([$duoOrder]);
$check($change['duo'] === 1 && $change['upgrade'] === 1 && $change['value'] === 9400
    && $change['paid'] === 4700 && $change['delta'] === 4200, 'Duo chosen at checkout and partially paid');
$check($change['a_orders']===1 && $change['a_full']===0 && $change['a_paid']===4700 && !$change['b_orders'],'A tracked once at deposit');
$duoOrder->via='lancering-b-duo-none';
$parts[1]->status='completed';
$fromB=mauyi_pack_results([$duoOrder]);
$check(!$fromB['a_orders'] && $fromB['b_orders']===1 && $fromB['b_full']===1 && $fromB['b_paid']===9400,'B tracked once after final payment');
$parts[1]->status='pending';
$duoOrder->via='lancering-b-duo-private';
$check(!mauyi_pack_results([$duoOrder])['b_orders'],'Unknown campaigns excluded');
$duoOrder->refunded = 1.0;
$check(mauyi_pack_results([$duoOrder])['paid'] === 0, 'Refunds excluded');
$sample->total = 52;
$check(!mauyi_fulfilment_order(100), 'Reject wrong duo price');
$sample->total = 94;
$sample->qty = 3;
$check(!mauyi_fulfilment_order(100), 'Reject extra bottle');
$sample->qty = 2;
$sample->pack = '';
$check(!mauyi_fulfilment_order(100), 'No implicit duo');
$sample = $single;
$parts = [];
echo "Coverage checks passed with in-memory fixtures. No HTTP, storage or delivery.\n";
