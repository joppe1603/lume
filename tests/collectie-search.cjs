// node --test tests/collectie-search.cjs (Node 22.15+)
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { registerHooks } = require('node:module')
const products = require('../lib/collectie/artikelen.json')
const routines = require('../lib/collectie/routines.json')
const hooks = registerHooks({
  resolve(name, context, next) {
    const resolved = next(['./jelly', './collectie/beeld'].includes(name) ? name + '.ts' : name, context)
    return resolved.url.endsWith('.ts') ? { ...resolved, format: 'module-typescript' } : resolved
  },
})
const { searchPages, productSearchPage, searchTerms, matchesPage } = require('../lib/page-search.ts')
hooks.deregister()

const productsIndex = products.map((p) => productSearchPage(p))
const pages = [
  ...routines.map((r) => ({ label: r.title, path: '/routine/' + r.slug })),
  { label: 'Verzorgingsduo’s voor gezicht, haar en lichaam', path: '/routine/duos' },
  ...productsIndex,
]
const search = (q) => searchPages(pages, searchTerms(q))

test('Dutch use cases, everyday spellings and accents', () => {
  for (const [q, path] of Object.entries({
    'Hoe haal ik mijn make-up eraf?': 'tweefasen-makeup-remover',
    'make up eraf': 'tweefasen-makeup-remover',
    'haar krullen wassen': 'krullenshampoo',
    'Welke shampoo voor krullend haar?': 'krullenshampoo',
    'shampoo op reis': 'mini-keratine-shampoo',
    'haarmasker voor vakantie': 'mini-keratine-masker',
    'cadeau voor krullen': 'krullen-set',
    'ik zoek een kadootje voor iemand met krullen': 'krullen-set',
    'shampoo 5ml': 'mini-keratine-shampoo',
    'serum 2 milliliter vitamine C': 'mini-vitamine-c',
    'reinigingsmelk 190 ML': 'reinigingsmelk',
    'JELLY SÉRUM': 'jelly-serum',
    'parfumvrije gezichtscreme': 'gezichtscreme-zonder-parfum',
  }))
    assert.equal(search(q)[0]?.path, '/products/' + path, q)
  assert.equal(search('serum en crème')[0]?.path, '/routine/ochtend')
  assert.deepEqual(
    search('olie voor mijn haar').map((p) => p.path),
    ['/products/rozemarijn-haarolie'],
  )
  assert.deepEqual(search('  '), [])
})

test('All product names and individual variants resolve to the right product and choice', () => {
  for (const p of products) {
    const path = '/products/' + p.slug
    assert.equal(search(p.name)[0]?.path, path, p.slug)
    const options = p.options.filter((o) => !o.incomplete)
    if (options.length < 2) continue
    for (const option of options) {
      const expected = '?variant=' + encodeURIComponent(option.id)
      assert.equal(search(p.name + ' ' + option.label)[0]?.path, path + expected, option.label)
    }
  }
})

test('Exact numbers, one variant at a time, ambiguous choices stay open', () => {
  assert.equal(search('foundation 10 Light Warm')[0].variant, '10 Light Warm')
  assert.equal(search('foundation 5')[0].variant, '05 Fair Neutral')
  assert.equal(search('foundation warm')[0].path, '/products/foundation-peptiden')
  assert.equal(search('handzeep munt groen')[0].variant, 'Munt en ceder · groene fles')
  for (const q of [
    'foundation 1 light warm',
    'foundation 10 deep',
    'foundation light deep',
    'foundation 30 medium',
    'foundation 10 15',
    'foundation cool warm',
    'shampoo 90ml',
    'handzeep grapefruit munt',
    'handzeep groen amber',
    'ginkgo 30ml amber',
    'dagcrème 15 ml zwart',
    'cafeinegel in onderzoek',
  ]) {
    assert.deepEqual(search(q), [], q)
    assert.ok(!productsIndex.some((p) => matchesPage(p, searchTerms(q))), q)
  }
})

test('Serum without retinol and ingredient-specific purchase intent', () => {
  for (const q of ['serum zonder retinol', 'bidens pilosa serum kopen', 'retinol alternatief serum'])
    assert.equal(search(q)[0]?.path, '/products/retinol-alternatief-serum', q)
})
