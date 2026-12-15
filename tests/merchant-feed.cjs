// Use Node 22.15+ without network, a database or any store credentials.
const { test } = require('node:test')
const { registerHooks } = require('node:module')
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { join } = require('node:path')
const hooks = registerHooks({
  resolve(name, context, next) {
    const res = next(
      ['./offer-state', './site-metadata', './jelly'].includes(name) ? name + '.ts' : name,
      context,
    )
    return res.url.endsWith('.ts') ? { ...res, format: 'module-typescript' } : res
  },
})
const { merchantFeed } = require('../lib/merchant-feed.ts')
const { readAvailability } = require('../lib/offer-state.ts')
const retired = ['events', 'fingerprint', 'consent'].map((x) =>
  require('../app/api/tracking/' + x + '/route.ts'),
)
hooks.deregister()
const keys = ['single', 'duo', 'trio'].flatMap((p) =>
  ['none', 'milk', 'cream', 'both'].map((e) => p + '-' + e),
)
const all = Object.fromEntries(keys.map((k) => [k, true]))
const data = [
  ['single-none', '', 52, 'flacon-en-doos', ''],
  ['duo-none', '?set=duo', 94, 'duo', '<g:multipack>2</g:multipack>'],
  ['trio-none', '?set=trio', 132, 'trio', '<g:multipack>3</g:multipack>'],
  ['single-both', '?extra=both', 110, 'routine-set', '<g:is_bundle>yes</g:is_bundle>'],
]
test('Old collectors reject without reading the request', async () => {
  for (const entry of retired) {
    const res = await entry.POST(
      new Proxy({}, { get: () => assert.fail('read a retired collector request') }),
    )
    assert.equal(res.status, 410)
    assert.equal(res.headers.get('cache-control'), 'no-store')
    assert.equal(await res.text(), '')
  }
})
test('Missing sales or ambiguous stock never create listings or retargeting', () => {
  for (const x of [
    undefined,
    null,
    {},
    [],
    false,
    { sales: true },
    { sales: 'yes', offers: all },
    { sales: true, offers: { 'single-none': 1 } },
    { sales: false, offers: all },
  ]) {
    const { sales, offers, reminders } = readAvailability(x)
    assert.equal(sales, false)
    assert.equal(reminders, false)
    assert.equal(Object.values(offers).some(Boolean), false)
    assert.doesNotMatch(merchantFeed(sales, offers), /in_stock|<item>/)
  }
})
test('All 4096 stock matrices match Woo selections, complete photographs and prices', () => {
  for (let n = 0; n < 4096; n++) {
    const raw = Object.fromEntries(keys.map((k, i) => [k, !!(n & (1 << i))]))
    const { sales, offers } = readAvailability({ sales: true, offers: raw })
    assert.equal(sales, raw['single-none'])
    for (const k of keys) assert.equal(offers[k], sales && raw[k])
    const feed = merchantFeed(sales, offers)
    const items = Array.from(feed.matchAll(/<item>(.*?)<\/item>/g), (r) => r[1])
    const enabled = data.filter(([k]) => offers[k])
    assert.equal(items.length, enabled.length)
    for (const [i, [k, path, total, image, type]] of enabled.entries()) {
      const item = items[i]
      assert.ok(item.includes('<link>https://mauyi.nl/products/jelly-serum' + path + '</link>'), k)
      assert.ok(item.includes('<g:price>' + total + '.00 EUR</g:price>'), k)
      assert.ok(item.includes(type), k)
      assert.ok(item.includes('<g:image_link>https://mauyi.nl/jelly/' + image + '.webp</g:image_link>'), k)
      assert.ok(existsSync(join(__dirname, '../public/jelly', image + '.webp')))
    }
  }
})
