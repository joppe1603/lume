// Run after "npm run build" with the collection visible. No network or Woo credentials.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync, readdirSync } = require('node:fs')
const { join } = require('node:path')
const { createHash } = require('node:crypto')
const products = require('../lib/collectie/artikelen.json')
const routines = require('../lib/collectie/routines.json')
const advice = Object.assign(
  {},
  ...readdirSync(join(__dirname, '../lib/collectie/advies'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => require('../lib/collectie/advies/' + f)),
)
const base = 'https://mauyi.nl'
const root = join(__dirname, '../.next/server/app')
const page = (route) => readFileSync(join(root, route + '.html'), 'utf8')
const allSlugs = new Set(products.map((p) => p.slug))
const liveSku = new Set(['jelly-serum', 'dagcreme', 'reinigingsmelk'])
const previews = products.filter((p) => !liveSku.has(p.slug))
const groupSlugs = new Set(products.map((p) => p.group))
const sitemap = Array.from(
  readFileSync(join(root, 'sitemap.xml.body'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g),
  (m) => m[1],
)
const pathOf = (p) => '/products/' + p.slug
test('Only distinct canonical pages go in the public sitemap, and each is linked without a search form', () => {
  assert.equal(new Set(sitemap).size, sitemap.length)
  assert.ok(sitemap.every((url) => url.startsWith(base + '/') && !/[?#]/.test(url)))
  for (const path of [
    '/keuzehulp',
    '/shop',
    ...routines.map((r) => '/routine/' + r.slug),
    ...products.map(pathOf),
  ]) {
    assert.ok(sitemap.includes(base + path), path)
  }
  for (const group of groupSlugs) {
    assert.ok(sitemap.includes(base + '/shop/' + group))
    const html = page('/shop/' + group)
    for (const p of products.filter((p) => p.group === group)) {
      assert.ok(html.includes('href="' + pathOf(p) + '"'), p.slug)
    }
  }
})
test('Every family has its own real question, practical alternative and tip', () => {
  assert.deepEqual(new Set(Object.keys(advice)), allSlugs)
  for (const field of ['question', 'answer', 'tip', 'difference']) {
    const values = Object.values(advice).map((a) => a[field]?.trim())
    assert.ok(values.every((x) => x && x.length > 12))
    assert.equal(new Set(values).size, products.length, field)
  }
  for (const [slug, a] of Object.entries(advice)) {
    assert.ok(a.question.endsWith('?') && allSlugs.has(a.alternative) && a.alternative !== slug, slug)
  }
})
test('Product guides do not advertise a checkout or stock. Titles, descriptions and page data agree.', () => {
  const titles = new Set(),
    descriptions = new Set()
  for (const p of previews) {
    const html = page(pathOf(p))
    const title = html.match(/<title>(.+?)<\/title>/)?.[1]
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
    assert.ok(title && description, p.slug)
    assert.ok(html.includes('rel="canonical" href="' + base + pathOf(p) + '"'), p.slug)
    assert.equal((html.match(/<h1(?:>| )/g) || []).length, 1, p.slug)
    assert.ok(!html.includes('noindex') && html.includes('Nog niet te bestellen'), p.slug)
    assert.ok(!html.includes('action="/kassa/start"'), p.slug)
    const blocks = Array.from(html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs), (m) =>
      JSON.parse(m[1]),
    )
    assert.ok(
      blocks.some((b) => b['@type'] === 'WebPage' && b.url === base + pathOf(p)),
      p.slug,
    )
    assert.ok(
      blocks.some((b) => b['@type'] === 'BreadcrumbList'),
      p.slug,
    )
    assert.doesNotMatch(JSON.stringify(blocks), /"@type":"(?:Offer|AggregateOffer|ProductGroup|Product)"/)
    for (const href of [
      '/products/' + advice[p.slug].alternative,
      '/routine/' + p.guide,
      '/shop/' + p.group,
      '/keuzehulp#' + p.group,
    ]) {
      assert.ok(html.includes('href="' + href + '"'), p.slug + ' -> ' + href)
    }
    titles.add(title)
    descriptions.add(description)
  }
  assert.equal(titles.size, previews.length)
  assert.equal(descriptions.size, previews.length)
})
test('Every share card is a distinct 1200 by 630 image and used on its own page', () => {
  const cards = new Set()
  for (const p of previews) {
    const path = '/collectie/kaart/' + p.slug
    const png = readFileSync(join(root, path + '.body'))
    assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a')
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])
    assert.ok(page(pathOf(p)).includes('property="og:image" content="' + base + path + '"'), p.slug)
    cards.add(createHash('sha256').update(png).digest('hex'))
  }
  assert.equal(cards.size, previews.length)
})
