<?php
/** Local generation from the exact WooCommerce drafts. No database or email transport. */
if (PHP_SAPI !== 'cli' || defined('ABSPATH')) exit(1);
define('ABSPATH', __DIR__.'/');
function add_action(...$ignored) {}
function add_filter(...$ignored) {}
require dirname(__DIR__).'/mu/mauyi-packs.php';
require dirname(__DIR__).'/mu/mauyi-launch-design.php';
require dirname(__DIR__).'/mu/mauyi-launch.php';
require dirname(__DIR__).'/mu/mauyi-followup-design.php';

$out = [];
foreach (mauyi_launch_options() as $key=>$option) {
    if (($argv[1] ?? '') === 'herinneringen') {
        foreach (array_keys(mauyi_followup_types()) as $type) $out[$key.'-'.$type] = $option + mauyi_followup_message($type, $key);
        continue;
    }
    foreach (['a','b'] as $variant) {
        $out[$key.'-'.$variant] = $option + mauyi_launch_message($key, $variant);
    }
}
echo json_encode($out, JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
