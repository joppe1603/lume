// Offline discovery regression test. Run with Node 22.15+ using node --test tests/collectie-discovery.cjs.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync, existsSync } = require('node:fs')
const { dirname, join } = require('node:path')
const { fileURLToPath, pathToFileURL } = require('node:url')
const { registerHooks } = require('node:module')
const ts = require('typescript')

const root = dirname(__dirname)
const base = 'https://mauyi.nl'
const privateRoutes = [
  '/admin',
  '/api/',
  '/kassa',
  '/checkout',
  '/orders/',
  '/order-confirmed',
  '/thanks',
  '/unsubscribe',
  '/jelly/afmelden',
]

// Read the actual server modules without building the site, connecting to the CMS or contacting WooCommerce.
function serverModules(extended) {
  const cleanups = []
  const hooks = registerHooks({
    resolve(name, context, next) {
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
      if (!url.startsWith(pathToFileURL(root).href) || !url.endsWith('.ts')) return next(url, context)
      const filename = fileURLToPath(url)
      cleanups.push(filename)
      const source = filename.endsWith('/lib/jelly-service.ts')
        ? 'exports.sales=false; exports.jellySalesOpen=async()=>exports.sales;'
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
  const before = process.env.MAUYI_COLLECTION_PREVIEW
  try {
    process.env.MAUYI_COLLECTION_PREVIEW = extended ? '1' : '0'
    return {
      get: require('../app/llms.txt/route').GET,
      directory: require('../lib/site-directory').directorySections,
      catalogue: require('../lib/collectie/advies').catalogueSections,
      sitemap: require('../app/sitemap').default,
      robots: require('../app/robots').default(),
      status: require('../lib/jelly-service'),
      collection: require('../lib/collectie'),
    }
  } finally {
    if (before === undefined) delete process.env.MAUYI_COLLECTION_PREVIEW
    else process.env.MAUYI_COLLECTION_PREVIEW = before
    hooks.deregister()
    for (const file of cleanups) delete require.cache[file]
  }
}

for (const extended of [true, false])
  test('Discovery for ' + (extended ? 'the complete collection' : 'the three core items'), async () => {
    const { get, directory, catalogue, sitemap, robots, status, collection } = serverModules(extended)
    const before = process.env.NEXT_PUBLIC_SUPABASE_URL
    let urls
    try {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL
      urls = (await sitemap()).map((item) => item.url)
    } finally {
      if (before !== undefined) process.env.NEXT_PUBLIC_SUPABASE_URL = before
    }
    assert.deepEqual(robots.sitemap, [base + '/sitemap.xml', base + '/product-images.xml'])
    const rule = robots.rules.find((rule) => rule.userAgent === '*')
    for (const path of privateRoutes) assert.ok(rule.disallow.includes(path), path)
    assert.equal(new Set(urls).size, urls.length)
    assert.equal(urls.filter((u) => u.includes('/products/')).length, extended ? 134 : 3)
    assert.equal(urls.filter((u) => u.includes('/routine/')).length, extended ? 23 : 2)
    assert.equal(urls.includes(base + '/routine/duos'), extended)
    assert.equal(urls.filter((u) => u.includes('/shop/')).length, extended ? 28 : 1)
    assert.equal(urls.filter((url) => new URL(url).pathname.split('/').length === 4 && url.startsWith(base + '/shop/')).length, extended ? 21 : 0)
    assert.ok(urls.every((u) => !/[?#]/.test(u) && !privateRoutes.some((path) => u.startsWith(base + path))))
    const pages = directory.concat(catalogue).flatMap((g) => g.pages)
    assert.equal(new Set(pages.map((p) => p.path)).size, pages.length)
    for (const p of pages) assert.equal(urls.includes(base + p.path), p.index !== false, p.path)
    assert.ok(pages.some((p) => p.path === '/herroepen' && p.index === false))
    for (const open of [false, true]) {
      status.sales = open
      const response = await get()
      const content = await response.text()
      assert.equal(response.status, 200)
      assert.equal(response.headers.get('Content-Type'), 'text/plain; charset=utf-8')
      // Stock or price is never asserted in a static directory, even with an open checkout.
      assert.ok(content.includes('Controleer prijs, inhoud en beschikbaarheid op de productpagina'))
      assert.equal(content.split('(gids, geen los aanbod)').length - 1, extended ? 26 : 0)
      assert.equal(content.includes('/routine/duos)'), extended)
      assert.equal(content.includes('/keuzehulp)'), extended)
      const addresses = [...content.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1].split('#')[0])
      for (const url of addresses) assert.ok(urls.includes(url), url)
      for (const g of collection.departments) assert.ok(addresses.includes(base + '/shop/' + g.slug), g.slug)
      for (const g of collection.guideList) assert.ok(addresses.includes(base + '/routine/' + g.slug), g.slug)
      for (const u of urls.filter(u => u.startsWith(base + '/products/') || u.startsWith(base + '/shop/')))
        assert.ok(addresses.includes(u), u)
      assert.doesNotMatch(content, /€\s*\d|De kassa is gesloten|nu op voorraad/i)
      assert.doesNotMatch(content, /\?set=|\?extra=|\?variant=|\?via=|aanbetaling|wachtlijst/i)
    }
  })
