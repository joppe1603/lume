// Use Node 22.15+ without network, a database or any store credentials.
const { test } = require('node:test')
const { registerHooks } = require('node:module')
const assert = require('node:assert/strict')
const { readFileSync, existsSync } = require('node:fs')
const { dirname, join } = require('node:path')
const { fileURLToPath, pathToFileURL } = require('node:url')
const ts = require('typescript')

const root = dirname(__dirname)
const hooks = registerHooks({
  resolve(name, context, next) {
    if (name === 'react') return { url: 'offline:cache', shortCircuit: true }
    if (name.startsWith('@/')) name = join(root, name.slice(2))
    if (
      context.parentURL?.startsWith(pathToFileURL(root).href) &&
      (name.startsWith('.') || name.startsWith(root + '/')) &&
      !name.endsWith('.json')
    ) {
      const path = name.startsWith('.') ? fileURLToPath(new URL(name, context.parentURL)) : name
      const target = existsSync(path + '.ts') ? path + '.ts' : join(path, 'index.ts')
      if (!existsSync(target)) return next(name, context)
      const url = pathToFileURL(target).href
      return { url, format: 'commonjs', shortCircuit: true }
    }
    return next(name, context)
  },
  load(url, context, next) {
    if (url === 'offline:cache')
      return { format: 'commonjs', source: 'exports.cache = fn => fn', shortCircuit: true }
    if (!url.startsWith(pathToFileURL(root).href) || !url.endsWith('.ts')) return next(url, context)
    const filename = fileURLToPath(url)
    const source = filename.endsWith('/lib/jelly-service.ts')
      ? 'exports.jellySalesOpen = () => { throw Error("unexpected network request") }'
      : ts.transpileModule(readFileSync(filename, 'utf8'), {
          compilerOptions: {
            target: ts.ScriptTarget.ES2022,
            module: ts.ModuleKind.CommonJS,
            esModuleInterop: true,
          },
        }).outputText
    return { format: 'commonjs', source, shortCircuit: true }
  },
})
const { merchantFeed } = require('../lib/merchant-feed.ts')
const { readAvailability } = require('../lib/offer-state.ts')
const retired = ['events', 'fingerprint', 'consent'].map((x) =>
  require('../app/api/tracking/' + x + '/route.ts'),
)
const { productData } = require('../lib/collectie/productdata')
const { products } = require('../lib/collectie')
const { verifiedJellyPack } = require('../lib/live-catalog')
hooks.deregister()
const registry = require('../lib/collectie/keuzeprijzen.json')
const skus = require('../lib/collectie/artikelnummers.json')
function snapshot(ids = Object.keys(registry)) {
  return {
    ok: true,
    preview: Object.fromEntries(ids.map((id) => [id, { ...registry[id] }])),
    prices: Object.fromEntries(ids.map((id) => [id, registry[id].price])),
  }
}
const jelly = 'bioactive-prebiotics-jelly-serum'
const milk = 'gentle-cleansing-milk'
const cream = 'moisturising-day-cream-2'
const essentials = snapshot([jelly, milk, cream])
const keys = ['single', 'duo', 'trio'].flatMap((p) =>
  ['none', 'milk', 'cream', 'both'].map((e) => p + '-' + e),
)
const all = Object.fromEntries(keys.map((k) => [k, true]))
const data = [
  ['single-none', '', 39, 'flacon-en-doos', ''],
  ['duo-none', '?set=duo', 70, 'duo', '<g:multipack>2</g:multipack>'],
  ['trio-none', '?set=trio', 99, 'trio', '<g:multipack>3</g:multipack>'],
  ['single-both', '?extra=both', 99, 'routine-set', '<g:is_bundle>yes</g:is_bundle>'],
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
    assert.doesNotMatch(merchantFeed(sales, offers, essentials), /in_stock|<item>/)
  }
})
test('All 4096 stock matrices match Woo selections, complete photographs and prices', () => {
  for (let n = 0; n < 4096; n++) {
    const raw = Object.fromEntries(keys.map((k, i) => [k, !!(n & (1 << i))]))
    const { sales, offers } = readAvailability({ sales: true, offers: raw })
    assert.equal(sales, raw['single-none'])
    for (const k of keys) assert.equal(offers[k], sales && raw[k])
    const feed = merchantFeed(sales, offers, essentials)
    const items = Array.from(feed.matchAll(/<item>(.*?)<\/item>/g), (r) => r[1]).filter((item) =>
      item.includes('<g:id>MAU-JELLY-'),
    )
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

test('Every registered pack has a unique feed ID with its on-page price and selection URL', () => {
  const sales = snapshot()
  const xml = merchantFeed(true, all, sales)
  const rows = new Map(
    [...xml.matchAll(/<item>(.*?)<\/item>/g)].map(([, row]) => [row.match(/<g:id>(.*?)<\/g:id>/)[1], row]),
  )
  assert.equal(rows.size, Object.keys(registry).length + 3)
  for (const id of Object.keys(registry)) {
    assert.ok(rows.has(skus[id]), id)
    if (id === jelly) continue
    const p = products.find((p) => p.options.some((o) => o.id === id))
    const { schema } = productData(p, sales, id)
    const product = schema.hasVariant?.[0] ?? schema
    assert.equal(product.sku, skus[id])
    assert.equal(product.size, registry[id].size)
    assert.equal(product.offers.price, registry[id].price)
    assert.ok(rows.get(product.sku).includes('<link>' + product.offers.url + '</link>'), id)
    assert.ok(
      rows.get(product.sku).includes('<g:price>' + product.offers.price.toFixed(2) + ' EUR</g:price>'),
      id,
    )
  }
})

test('Unapproved prices or pack sizes suppress only the affected listing and dependent set', () => {
  const product = products.find((p) => p.slug === 'reinigingsmelk')
  for (const change of [
    (c) => {
      c.preview[milk].size = '95 ml'
    },
    (c) => {
      c.prices[milk] = c.preview[milk].price = 1
    },
    (c) => {
      delete c.preview[milk]
    },
    (c) => {
      c.prices[milk] = NaN
    },
    (c) => {
      c.preview[milk].price++
    },
  ]) {
    const c = snapshot()
    change(c)
    const xml = merchantFeed(true, all, c)
    assert.equal(productData(product, c, milk).schema, null)
    assert.equal(verifiedJellyPack(c, 'both'), false)
    assert.equal(verifiedJellyPack(c, 'cream'), true)
    assert.ok(!xml.includes('<g:id>' + skus[milk] + '</g:id>'))
    assert.ok(!xml.includes('<g:id>MAU-JELLY-ROUTINE</g:id>'))
    assert.equal(xml.match(/<item>/g).length, Object.keys(registry).length + 1)
  }
  assert.doesNotMatch(merchantFeed(true, all, { ...essentials, ok: false }), /<item>/)
})
