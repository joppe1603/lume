<?php
/** Local catalog rehearsal. Run inside the isolated SQLite demo only.
 * Never writes a supplier ID, a price, or an available item. Intentionally NOT an MU plugin.
 */
if (PHP_SAPI !== 'cli' || !defined('ABSPATH') || !defined('SQLITE_DB_DROPIN_VERSION')
    || wp_get_environment_type() !== 'local' || !defined('WP_HTTP_BLOCK_EXTERNAL') || WP_HTTP_BLOCK_EXTERNAL !== true
    || ini_get('allow_url_fopen') || array_filter(['mail','curl_exec','curl_multi_exec','fsockopen','pfsockopen','stream_socket_client'], 'function_exists')
    || get_option('siteurl') !== 'http://localhost:4188' || get_option('mauyi_sales_open') !== 'no'
    || get_option('selfnamed_api_key') || get_option('mollie-payments-for-woocommerce_live_api_key')) exit(71);

$rows = json_decode(file_get_contents(dirname(__DIR__,2).'/lib/collectie/artikelen.json'), true, 512, JSON_THROW_ON_ERROR);
$existing = ['jelly-serum','reinigingsmelk','dagcreme'];
$seen = $expected = $setFor = $plan = $owned = $ids = [];
$new = $updated = $linked = $variants = $crossCount = $upCount = $setCount = $sizeCount = $pairCount = 0;
function mc_ensure($pass, $msg) { if (!$pass) throw new RuntimeException($msg); }
function mc_sku($key) { return 'MAU-CONCEPT-'.strtoupper(substr(hash('sha256',$key),0,15)); }

// Read post status and identity before Woo can regenerate variation titles during a read.
function mc_checked_post($id, $key, $type, $parent, $reference) {
    $post = get_post($id);
    $variation = $type === 'variation';
    mc_ensure($post && $post->post_type === ($variation ? 'product_variation' : 'product')
        && $post->post_status === ($variation ? 'private' : 'draft')
        && (int)$post->post_parent === $parent && (!$variation || $parent > 0), 'Unsafe draft or parent: '.$key);
    $fields = ['_ma_draft_identity'=>$key, '_sku'=>mc_sku($key), '_ma_catalog_reference'=>$reference,
        '_price'=>'', '_regular_price'=>'', '_sale_price'=>'', '_stock_status'=>'outofstock',
        '_stock'=>'', '_manage_stock'=>'no', '_backorders'=>'no', '_selfnamed_product_id'=>''];
    foreach ($fields as $field=>$value) {
        mc_ensure(get_post_meta($id,$field,true) === $value, 'Refusing incompatible draft: '.$key.' '.$field);
    }
}
function mc_checked_product($p, $type) {
    mc_ensure($p && $p->is_type($type) && $p->get_catalog_visibility('edit') === 'hidden'
        && $p->get_status('edit') === ($type === 'variation' ? 'private' : 'draft')
        && !$p->is_purchasable() && !$p->is_in_stock() && $p->get_price('edit') === ''
        && !$p->get_meta('_selfnamed_product_id'), 'Unexpected product state');
}
function mc_draft($key, $type, $parent = 0) {
    global $owned;
    if (isset($owned[$key])) return $owned[$key];
    $p = match ($type) {
        'variable'=>new WC_Product_Variable(), 'variation'=>new WC_Product_Variation(), 'simple'=>new WC_Product_Simple()
    };
    $p->set_sku(mc_sku($key));
    $p->set_status($parent ? 'private' : 'draft');
    $p->set_catalog_visibility('hidden');
    $p->set_stock_status('outofstock');
    $p->set_backorders('no');
    if ($parent) $p->set_parent_id($parent);
    $p->update_meta_data('_ma_draft_identity',$key);
    return $p;
}
// Empty optional fields remove only our own formerly imported metadata.
function mc_sync($p, $meta) {
    global $new, $updated;
    $fresh = !$p->get_id();
    $dirty = $fresh || (bool)$p->get_changes();
    foreach ($meta as $field=>$value) {
        $key = '_ma_catalog_'.$field;
        if ($value === null || $value === [] || $value === '') {
            if (!$p->meta_exists($key)) continue;
            $p->delete_meta_data($key);
        } else {
            if ($p->get_meta($key,true,'edit') === $value) continue;
            $p->update_meta_data($key,$value);
        }
        $dirty = true;
    }
    if ($dirty) {
        mc_ensure($p->save() > 0,'Cannot save local draft');
        if ($fresh) $new++; else $updated++;
    }
}
function mc_option_meta($option) {
    global $setFor;
    // References here are public catalog slugs only. No account-specific ID can go here.
    $ref = $option['id'];
    return ['reference'=>$ref, 'label'=>$option['label'], 'size'=>$option['size'],
        'parts'=>$option['parts'] ?? [], 'sets'=>$setFor[$ref] ?? [], 'pair'=>$option['pair'] ?? '',
        'swatch'=>$option['swatch'] ?? '', 'incomplete'=>!empty($option['incomplete']) ? 'yes' : ''];
}
foreach ($rows as $record) {
    $slug = $record['slug'];
    $options = $record['options'];
    mc_ensure(!isset($seen[$slug]) && preg_match('/^[a-z0-9-]+$/D',$slug) && count($options)
        && count(array_unique(array_column($options,'label'))) === count($options), 'Invalid article '.$slug);
    $seen[$slug] = $record;
    $multi = count($options)>1;
    $key = 'group/'.$slug;
    $skip = in_array($slug,$existing,true);
    if (!$skip) $plan[$key] = [$multi ? 'variable' : 'simple', '', $multi ? '' : $options[0]['id']];
    foreach ($options as $option) {
        $ref = $option['id'];
        mc_ensure(!isset($expected[$ref]) && preg_match('/^[A-Za-z0-9_-]+$/D',$ref)
            && trim($option['label']) !== '' && !str_contains($option['label'],'|'), 'Invalid option '.$ref);
        $expected[$ref] = $slug;
        if (!$skip && $multi) $plan['variant/'.$ref] = ['variation', $key, $ref];
    }
}
foreach ($rows as $record) {
    $slug = $record['slug'];
    foreach (array_merge($record['links'],isset($record['larger']) ? [$record['larger']] : []) as $link) {
        mc_ensure(isset($seen[$link]) && $link !== $slug, 'Invalid product link: '.$slug);
    }
    foreach ($record['options'] as $option) {
        $ref = $option['id'];
        if (isset($option['swatch'])) mc_ensure(preg_match('/^#[a-fA-F0-9]{6}$/D',$option['swatch']), 'Invalid color');
        if (isset($option['pair'])) {
            mc_ensure(isset($expected[$option['pair']]) && $expected[$option['pair']] !== $slug, 'Invalid pair');
            $pairCount++;
        }
        if (isset($option['parts'])) {
            mc_ensure($record['group'] === 'sets' && count($option['parts']) >= 2
                && count(array_unique($option['parts'])) === count($option['parts']), 'Invalid set');
            foreach ($option['parts'] as $part) {
                mc_ensure(isset($expected[$part]) && $seen[$expected[$part]]['group'] !== 'sets', 'Invalid part');
                $setFor[$part][] = $ref;
            }
            $setCount++;
        }
    }
}
// Refuse a collision anywhere before touching a single draft. Never reparent existing variants.
$found = [];
foreach ($plan as $key=>[$type,$parentKey,$reference]) {
    $id = (int)wc_get_product_id_by_sku(mc_sku($key));
    if (!$id) continue;
    $found[$key] = $id;
    mc_checked_post($id,$key,$type,$found[$parentKey] ?? 0,$reference);
}
foreach ($found as $key=>$id) {
    $p = wc_get_product($id);
    mc_checked_product($p,$plan[$key][0]);
    if ($p->is_type('variable')) {
        $children = [];
        foreach ($seen[substr($key,6)]['options'] as $o) {
            if (isset($found['variant/'.$o['id']])) $children[] = $found['variant/'.$o['id']];
        }
        mc_ensure(!array_diff($p->get_children(),$children),'Unowned child variant');
    }
    $owned[$key] = $p;
}
foreach ($rows as $record) {
    $slug = $record['slug'];
    $key = 'group/'.$slug;
    if (!isset($plan[$key])) continue;
    $options = $record['options'];
    $multi = count($options)>1;
    $p = mc_draft($key,$plan[$key][0]);
    if ($p->get_name('edit') !== $record['name']) $p->set_name($record['name']);
    if ($p->get_short_description('edit') !== $record['intro']) $p->set_short_description($record['intro']);
    $meta = ['group'=>$record['group'], 'section'=>$record['section'], 'link'=>'/products/'.$slug,
        'guide'=>$record['guide'], 'larger'=>$record['larger'] ?? ''];
    if ($multi) {
        $labels = array_column($options,'label');
        $attrs = $p->get_attributes('edit');
        mc_ensure(!$attrs || array_keys($attrs) === ['variant'], 'Unknown product attributes');
        $attr = $attrs['variant'] ?? null;
        if (!$attr || $attr->get_options() !== $labels || !$attr->get_visible() || !$attr->get_variation()) {
            $attr = new WC_Product_Attribute();
            $attr->set_id(0);
            $attr->set_name('Variant');
            $attr->set_options($labels);
            $attr->set_visible(true);
            $attr->set_variation(true);
            $p->set_attributes([$attr]);
        }
    } else $meta += mc_option_meta($options[0]);
    mc_sync($p,$meta);
    $ids[$slug] = (int)$p->get_id();
    if (!$multi) continue;
    foreach ($options as $option) {
        $v = mc_draft('variant/'.$option['id'],'variation',$ids[$slug]);
        $attrs = ['variant'=>$option['label']];
        if ($v->get_attributes('edit') !== $attrs) $v->set_attributes($attrs);
        // WooCommerce derives variation titles from the parent name and the chosen attribute.
        mc_sync($v,mc_option_meta($option));
        mc_ensure($v->get_parent_id() === $ids[$slug] && $v->get_attributes('edit') === $attrs,'Variation mismatch');
        mc_checked_product($v,'variation');
        $variants++;
    }
}
foreach ($ids as $slug=>$id) {
    $record = $seen[$slug];
    $p = wc_get_product($id);
    mc_checked_product($p,$plan['group/'.$slug][0]);
    $cross = $record['links'];
    $up = [];
    if (!empty($record['larger']) && isset($ids[$record['larger']])) {
        $up[] = $record['larger'];
        $sizeCount++;
    }
    foreach ($record['options'] as $option) {
        foreach ($setFor[$option['id']] ?? [] as $bundle) $up[] = $expected[$bundle];
        if (isset($option['pair'])) $cross[] = $expected[$option['pair']];
    }
    // WooCommerce links use only local draft parent IDs. Variant-specific matches stay in metadata.
    $resolve = static fn($slugs)=>array_values(array_filter(array_map(
        static fn($target)=>$ids[$target] ?? null, array_unique($slugs)
    )));
    $up = $resolve($up);
    $cross = array_values(array_diff($resolve($cross),$up));
    $crossCount += count($cross);
    $upCount += count($up);
    if ($p->get_cross_sell_ids('edit') !== $cross || $p->get_upsell_ids('edit') !== $up) {
        $p->set_cross_sell_ids($cross);
        $p->set_upsell_ids($up);
        mc_ensure($p->save() === $id,'Link save failed');
        $linked++;
    }
    mc_checked_product($p,$plan['group/'.$slug][0]);
}
echo 'PASS '.count($seen).' families, '.count($expected).' catalog records. '.count($ids).' Woo drafts, '
    .$variants.' disabled variations, '.$crossCount.' cross-sells, '.$upCount.' upsells ('.$sizeCount.' full-size, '
    .($upCount-$sizeCount).' sets), '.$setCount.' set options, '.$pairCount.' paired variants. New '.$new.', content changed '
    .$updated.', links changed '.$linked.'. No production IDs, no price, no stock.'.PHP_EOL;
