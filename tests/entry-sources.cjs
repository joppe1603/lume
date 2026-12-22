// Run node --test tests/entry-sources.cjs with Node 22.15+ and PHP 8.3+.
// No WordPress bootstrap, outbound requests, customer records or external credentials.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { registerHooks } = require('node:module')
const { writeFileSync, readFileSync } = require('node:fs')
const { resolve } = require('node:path')
const root = resolve(__dirname, '..')
const invalid = [
  'google',
  'google-unknown',
  'instagram-extra-id',
  'journal-test',
  'ig-1234',
  'gids-anything',
  'google-koop-gel-other',
  'meta-duo\n',
  'meta-plek-gel ',
  'meta-\u200bduo',
  'mail-mandje-duo-none-123',
  'lancering-a-trio-unknown',
  'gids-onder-make-up-balk-balk',
  'https://example.invalid',
  '__proto__',
  'constructor',
  'test@example.invalid',
  '',
  1,
  null,
  true,
  [],
  ['google-koop-gel'],
]
const php = String.raw`
define('ABSPATH',getcwd());
function add_action($name,$callback,...$a) { $GLOBALS['hooks'][$name][]=$callback; }
function add_filter(...$a){}
function get_option($name){return 'no';}
function wp_get_environment_type(){return 'local';}
function WC(){return $GLOBALS['mock'];}
$mock = (object) ['session'=>new class {
    public $via;
    function get($name,$otherwise){return $name==='mauyi_source' ? $this->via : $otherwise;}
}];
$order=new class {
    public $tags=[];
    function update_meta_data($key, $value){$this->tags[$key]=$value;}
};
require 'woocommerce/mu/mauyi-pilot.php';
$labels=mauyi_entry_labels();
foreach ([$labels, json_decode(stream_get_contents(STDIN),true)] as $ix=>$inputs) {
    foreach ($inputs as $value) {
        $expected = $ix===0 ? $value : 'product';
        if (mauyi_entry_source($value)!==$expected) throw new Exception('Invalid POST treatment');
        $mock->session->via=$value;
        $order->tags=[];
        foreach([null,'no','1',1,['yes']] as $declined) {
            $_POST['mauyi_stats_consent']=$declined;
            $hooks['woocommerce_checkout_create_order'][0]($order);
            if ($order->tags['_mauyi_herkomst']!=='product') throw new Exception('Order source without current consent');
        }
        $_POST['mauyi_stats_consent']='yes';
        $hooks['woocommerce_checkout_create_order'][0]($order);
        if ($order->tags['_mauyi_herkomst']!==$expected) throw new Exception('Session was not rechecked');
    }
}
require 'woocommerce/mu/mauyi-packs.php';
require 'woocommerce/mu/mauyi-launch-design.php';
require 'woocommerce/mu/mauyi-launch.php';
require 'woocommerce/mu/mauyi-followup-design.php';
foreach(mauyi_launch_options() as $key=>$_){
    foreach(['a','b'] as $v) $links['lancering-'.$v.'-'.$key]=mauyi_launch_message($key,$v)['link'];
    foreach(mauyi_followup_types() as $v=>$_) $links['mail-'.$v.'-'.$key]=mauyi_followup_message($v,$key)['link'];
}
echo json_encode(['labels'=>$labels, 'links'=>$links,'campaigns'=>mauyi_entry_campaigns()],JSON_THROW_ON_ERROR);
`
const fixture = JSON.parse(
  execFileSync('php', ['-n', '-r', php], { cwd: root, input: JSON.stringify(invalid) }),
)
const labelsPath = resolve(root, 'lib/entry-sources.ts')
const literals = fixture.labels
  .map((name) => {
    assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(name.length <= 60)
    return "  '" + name + "',"
  })
  .join('\n')
assert.equal(new Set(fixture.labels).size, fixture.labels.length, 'Duplicate label in PHP')
if (process.argv.includes('--write-labels')) {
  const source = readFileSync(labelsPath, 'utf8')
  const table = /export const entryLabels: readonly string\[\] = \[\n[\s\S]*?\n\]/
  assert.match(source, table)
  writeFileSync(
    labelsPath,
    source.replace(table, 'export const entryLabels: readonly string[] = [\n' + literals + '\n]'),
  )
}
const hook = registerHooks({
  resolve(name, context, next) {
    if (name === '@/lib/tracking') name = './tracking'
    if (['./analytics', './tracking', './entry-sources'].includes(name)) name += '.ts'
    const result = next(name, context)
    return result.url.endsWith('.ts') ? { ...result, format: 'module-typescript' } : result
  },
})
const { entryLabels, allowedEntry } = require('../lib/entry-sources.ts')
const { entryVia } = require('../lib/analytics.ts')
const { clearOptionalStorage, fullConsent } = require('../lib/tracking.ts')
const { competitors, guides } = require('../lib/seo-pages.ts')
const { countStep } = require('../lib/jelly-flow.ts')
hook.deregister()

class Storage {
  getItem(key) {
    return this[key] ?? null
  }
  setItem(key, value) {
    this[key] = value
  }
  removeItem(key) {
    delete this[key]
  }
}
const sent = []
function reset(via, enabled = true) {
  global.window = {}
  global.location = { search: '?via=' + encodeURIComponent(via), pathname: '/products/jelly-serum' }
  global.localStorage = new Storage()
  global.sessionStorage = new Storage()
  global.fetch = async (target, options) => {
    sent.push({ target, options, body: JSON.parse(options.body) })
    return { ok: true }
  }
  sent.length = 0
  if (enabled) localStorage.setItem('mauyi-cookie-consent', JSON.stringify(fullConsent()))
}

test('Browser labels match all PHP labels and valid server-side order sources exactly', () => {
  assert.deepEqual(entryLabels, fixture.labels)
  for (const tag of entryLabels) {
    reset(tag)
    assert.equal(entryVia(), tag)
    assert.equal(sessionStorage.getItem('mauyi-entry-via'), tag)
  }
  for (const [prefix, articles] of [
    ['gids-', guides],
    ['vs-', competitors],
  ]) {
    for (const { slug } of articles)
      for (const suffix of ['', '-balk']) assert.ok(allowedEntry(prefix + slug + suffix))
  }
})

test('Unlisted text, duplicate parameters and stale free-text sources cannot become a new source', () => {
  for (const tag of invalid.filter((v) => typeof v === 'string')) {
    reset(tag)
    sessionStorage.setItem('mauyi-entry-via', tag)
    assert.equal(entryVia(), null)
    assert.equal(sessionStorage.getItem('mauyi-entry-via'), null)
  }
  reset('google-koop-gel')
  location.search += '&via=meta-etiket'
  assert.equal(entryVia(), null)
  location.search = '?via=meta-etiket'
  sessionStorage.setItem('mauyi-entry-via', 'google-unknown')
  assert.equal(entryVia(), 'meta-etiket')
  location.search = '?via=ingredients'
  assert.equal(entryVia(), 'meta-etiket')
})

test('No optional count with no consent, expired consent, private path or blocked storage', () => {
  reset('meta-plek-gel', false)
  assert.equal(entryVia(), null)
  countStep('visit')
  const expired = { ...fullConsent(), updatedAt: new Date(Date.now() - 181 * 86400000).toISOString() }
  localStorage.setItem('mauyi-cookie-consent', JSON.stringify(expired))
  assert.equal(entryVia(), null)
  countStep('visit')
  localStorage.setItem('mauyi-cookie-consent', JSON.stringify(fullConsent()))
  for (const path of ['/admin', '/kassa/start', '/herroepen', '/jelly/afmelden']) {
    location.pathname = path
    countStep('visit')
  }
  assert.deepEqual(Object.keys(sessionStorage), [])
  assert.equal(sent.length, 0)
  location.pathname = '/'
  sessionStorage = {
    getItem() {
      throw new Error('Storage disabled')
    },
  }
  countStep('visit')
  assert.equal(sent.length, 0)
})

test('60 real campaign templates, links and channels preserve the exact selection', () => {
  assert.equal(Object.keys(fixture.links).length, 60)
  for (const [tag, link] of Object.entries(fixture.links)) {
    const url = new URL(link)
    assert.equal(url.origin + url.pathname, 'https://mauyi.nl/products/jelly-serum')
    const [kind, type, pack, extra] = tag.split('-')
    assert.equal(url.searchParams.get('set') || 'single', pack)
    assert.equal(url.searchParams.get('extra') || 'none', extra)
    assert.deepEqual(url.searchParams.getAll('via'), [tag])
    reset(tag)
    assert.equal(entryVia(), tag)
    countStep('visit', 'product')
    assert.equal(sent.length, 1)
    assert.equal(sent[0].body.channel, (kind === 'mail' ? 'mail-' : 'launch-') + type)
  }
})

test('All admin campaigns and six prepared ads use neutral counters and no third-party fetches', () => {
  for (const [channel, names] of Object.entries(fixture.campaigns)) {
    for (const name of names) {
      const tag = channel + '-' + name
      reset(tag)
      assert.equal(entryVia(), tag)
      countStep('visit', 'product')
      countStep('product', 'checkout')
      countStep('checkout')
      assert.equal(sent.length, 2)
      for (const [n, { target, options, body }] of sent.entries()) {
        assert.equal(target, '/api/jelly/flow')
        assert.equal(options.credentials, 'omit')
        assert.equal(options.referrerPolicy, 'no-referrer')
        assert.deepEqual(body, { analytics: true, stage: n ? 'checkout' : ['visit', 'product'], channel })
      }
      localStorage.removeItem('mauyi-cookie-consent')
      clearOptionalStorage()
      assert.deepEqual(Object.keys(sessionStorage), [])
      assert.equal(entryVia(), null)
      countStep('visit')
      assert.equal(sent.length, 2)
    }
  }
  for (const tag of [
    'google-koop-gel',
    'google-koop-ochtend',
    'meta-plek-gel',
    'meta-etiket',
    'meta-drie-stappen',
    'meta-duo',
  ]) {
    assert.ok(allowedEntry(tag))
  }
})

test('Cart counts only once per consenting tab and keeps the original guide channel', () => {
  reset('', false)
  countStep('cart')
  assert.equal(sent.length, 0)
  reset('')
  location.pathname = '/alternatives/paulas-choice'
  countStep('visit')
  location.pathname = '/products/hydraterend-serum'
  countStep('product')
  countStep('cart')
  countStep('cart')
  countStep('checkout')
  assert.deepEqual(sent.map(x=>x.body.stage), ['visit','product','cart','checkout'])
  assert.deepEqual(sent[2].body, {analytics:true,stage:'cart',channel:'guide'})
  reset('')
  countStep('checkout')
  assert.deepEqual(sent.map(x=>x.body.stage),['checkout'])
})

test('Search referral counters require new opt-in and retain only the coarse channel', () => {
  const sources = {
    'www.google.nl':'ref-google', 'google.com':'ref-google', 'www.bing.com':'ref-bing',
    'duckduckgo.com':'ref-ddg', 'chatgpt.com':'ref-chatgpt', 'chat.openai.com':'ref-chatgpt',
    'www.perplexity.ai':'ref-perplex', 'gemini.google.com':'ref-gemini',
    'claude.ai':'ref-claude', 'copilot.microsoft.com':'ref-copilot',
  }
  for (const [host, channel] of Object.entries(sources)) {
    reset('')
    global.document = {referrer:'https://' + host + '/private-path?q=private-query'}
    countStep('visit')
    document.referrer = ''
    countStep('product')
    countStep('cart')
    countStep('cart')
    countStep('checkout')
    assert.deepEqual(sent.map(x=>x.body), ['visit','product','cart','checkout'].map(stage=>({analytics:true,stage,channel})))
    assert.equal(entryVia(), null)
    assert.doesNotMatch(JSON.stringify([sent,localStorage,sessionStorage]), /private-path|private-query/)
    assert.equal(allowedEntry(channel),false)
    assert.ok(channel.length<=12)
    for (const file of ['app/api/jelly/[action]/route.ts','woocommerce/mu/mauyi-flow.php']) {
      assert.ok(readFileSync(resolve(root,file),'utf8').includes("'"+channel+"'"))
    }
    clearOptionalStorage()
    assert.deepEqual(Object.keys(sessionStorage),[])
  }
  delete global.document
})

test('Untrusted referrers, old choices, private pages and explicit campaigns', () => {
  global.document = {referrer:'https://chatgpt.com/'}
  reset('',false)
  countStep('visit')
  assert.equal(sent.length,0)
  reset('')
  location.pathname='/checkout'
  countStep('visit')
  assert.equal(sent.length,0)
  reset('')
  const legacy=fullConsent()
  delete legacy.referralChannels
  localStorage.setItem('mauyi-cookie-consent',JSON.stringify(legacy))
  countStep('visit')
  assert.equal(sent[0].body.channel,'store')
  reset('google-etiket')
  countStep('visit')
  assert.equal(sent[0].body.channel,'google')
  for (const referrer of ['https://chatgpt.com.invalid/', 'http://google.nl/', 'https://google.nl:8443/', 'https://example.net/?via=google','https://mauyi.nl/', '']) {
    reset('')
    document.referrer=referrer
    countStep('visit')
    assert.equal(sent[0].body.channel,'store')
  }
  delete global.document
})
