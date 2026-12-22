// Offline release checks. Run with Node 22.15+ using node --test tests/collectie-ontwerpen.cjs.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { existsSync, readdirSync, readFileSync } = require('node:fs')
const { registerHooks } = require('node:module')
const { join } = require('node:path')

// Load the same complete catalogue used by the shop, even when preview discovery is off locally.
const hooks = registerHooks({
  resolve(name, context, next) {
    const ts = ['./beeld', './jelly', './collectie/beeld'].includes(name)
    const resolved = next(ts ? name + '.ts' : name, context)
    if (resolved.url.endsWith('.json')) return { ...resolved, importAttributes: { type: 'json' } }
    return resolved.url.endsWith('.ts') ? { ...resolved, format: 'module-typescript' } : resolved
  },
})
const before = process.env.MAUYI_COLLECTION_PREVIEW
process.env.MAUYI_COLLECTION_PREVIEW = '1'
const { previews, installed, readyChoices, bySlug } = require('../lib/collectie/index.ts')
const { designFile, pictureSrc } = require('../lib/collectie/beeld.ts')
const { catalogPicture, studioViews } = require('../lib/collectie/atelier.ts')
const prices = require('../lib/collectie/keuzeprijzen.json')
const { buyerQuestion } = require('../lib/collectie/vragen.ts')
const { productSearchPage, searchPages, searchTerms } = require('../lib/page-search.ts')
if (before === undefined) delete process.env.MAUYI_COLLECTION_PREVIEW
else process.env.MAUYI_COLLECTION_PREVIEW = before
hooks.deregister()

const choices = (p) => p.options.filter((o) => !o.incomplete)
const options = previews.flatMap((p) => choices(p).map((o) => [p, o]))
const publicDir = join(__dirname, '../public')
const manifest = join(__dirname, 'ontwerpen.json')
// The main white 50 ml bottle has its own existing WooCommerce image.
const creams = {
  'moisturising-day-cream-3': [
    'dagcreme-v2.webp',
    '15 ml · witte verpakking',
    '15 ml',
    '5c77542dca569752e96fb13c620e09af21694edbab8a72f992f02442c768c9a5',
  ],
  'moisturising-day-cream': [
    'dagcreme-v3.webp',
    '50 ml · zwarte pomp',
    '50 ml',
    '5a1126d1f46eb18a22be4909067259585a57e564e1d254522cad8f7a47266dec',
  ],
}

function webpHash(path, message) {
  const file = join(publicDir, path)
  assert.ok(existsSync(file), 'Ontbrekend productbeeld voor ' + message + ' — ' + path)
  const bytes = readFileSync(file)
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', path)
  assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, path)
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path)
  assert.ok(['VP8 ', 'VP8L', 'VP8X'].includes(bytes.toString('ascii', 12, 16)), path)
  assert.ok(bytes.readUInt32LE(16) > 0 && bytes.readUInt32LE(16) + 20 <= bytes.length, path)
  return createHash('sha256').update(bytes).digest('hex')
}

test('131 productgidsen hebben elk hun eigen tweede vraag en antwoord', () => {
  const sources = ['gezicht', 'verzorging', 'sets']
  const rows = sources.flatMap((source) =>
    Object.entries(require('../lib/collectie/vragen/' + source + '.json')),
  )
  const advice = Object.assign(
    {},
    ...sources.map((source) => require('../lib/collectie/advies/' + source + '.json')),
  )
  const normalized = (s) =>
    s
      .normalize('NFC')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
  const questions = new Set(Object.values(advice).map((a) => normalized(a.question)))
  const answers = new Set(Object.values(advice).map((a) => normalized(a.answer)))
  assert.equal(previews.length, 131)
  assert.deepEqual(rows.map(([slug]) => slug).sort(), previews.map((p) => p.slug).sort())
  for (const [slug, row] of rows) {
    assert.ok(advice[slug]?.question && advice[slug]?.answer, 'Eerste vraag ontbreekt voor ' + slug)
    assert.deepEqual(buyerQuestion(slug), row, slug)
    assert.match(row.question, /^\S.*\?$/, slug)
    assert.match(row.answer, /^\S.*[.!?]$/, slug)
    for (const [text, seen] of [
      [row.question, questions],
      [row.answer, answers],
    ]) {
      const key = normalized(text)
      assert.ok(key && !seen.has(key), slug + ' bevat lege of herhaalde tekst — ' + text)
      seen.add(key)
    }
  }
  for (const slug of Object.keys(installed)) assert.equal(buyerQuestion(slug), undefined, slug)
})

test('De cadeausets verwijzen naar de juiste formaten van de crème en olie', () => {
  // The supplier's routine SKU omits size suffixes. These are the individual
  // product links on the corresponding Selfnamed gift pages (15 December 2026).
  const expected = {
    'anti-age-day-cream-4': ['clear-complexion-set', 'timeless-radiance-set'],
    'anti-age-day-cream-2': ['oog-en-gezicht-set', 'peptiden-duo', 'verzorging-trio'],
    'moisturising-day-cream-3': ['daily-radiance-set', 'glow-trio', 'hydratatie-set'],
    'nourishing-facial-oil-3': ['glow-trio'],
  }
  const boxes = options.filter(([p]) => p.group === 'sets')
  assert.equal(boxes.length, 24)
  assert.equal(boxes.flatMap(([, o]) => o.parts || []).length, 66)
  for (const [id, slugs] of Object.entries(expected)) {
    const matches = boxes.filter(([, o]) => o.parts?.includes(id)).map(([p]) => p.slug)
    assert.deepEqual(matches.sort(), slugs, id)
  }
})

test('Zoeken, productkeuze, sets en bijpassende producten volgen de geselecteerde variant', () => {
  for (const p of previews) {
    const page = productSearchPage(p)
    const valid = choices(p)
    const ready = readyChoices(p)
    assert.ok(valid.length, 'Geen volledige uitvoering voor ' + p.slug)
    assert.deepEqual(
      ready.map((o) => o.id),
      valid.map((o) => o.id),
      p.slug,
    )
    assert.equal(page.photo, designFile(p, valid[0].id), p.slug)
    assert.deepEqual(
      page.options?.map((o) => o.id) || [],
      valid.length > 1 ? valid.map((o) => o.id) : [],
      p.slug,
    )
    for (const o of ready) {
      if (ready.length > 1) {
        const [hit] = searchPages([page], searchTerms(p.name + ' ' + o.label))
        assert.equal(hit?.path, page.path + '?variant=' + encodeURIComponent(o.id), o.id)
        assert.equal(hit.photo, designFile(p, o.id), o.id)
      }
      assert.equal(o.inside.length, o.parts?.length || 0, o.id)
      for (const [index, link] of [...o.inside, ...o.also].entries()) {
        const url = new URL(link.href, 'https://mauyi.nl')
        const target = bySlug.get(url.pathname.replace(/^\/products\//, ''))
        assert.ok(target, link.href)
        const id =
          target.slug === 'dagcreme'
            ? choices(target).find((option) => option.label === link.detail)?.id
            : url.searchParams.get('variant') || choices(target)[0]?.id
        if (index < o.inside.length) assert.equal(id, o.parts[index], o.id + ' → ' + link.href)
        assert.ok(
          choices(target).some((option) => option.id === id),
          link.href,
        )
        const expected = Object.hasOwn(creams, id)
          ? '/ontwerpen/' + creams[id][0]
          : installed[target.slug]?.image || designFile(target, id)
        assert.equal(link.photo, expected, o.id + ' → ' + link.href)
      }
    }
  }
})

test('De twee extra dagcrèmes gebruiken hun eigen ontwerp naast de witte 50 ml-flacon', () => {
  const p = bySlug.get('dagcreme')
  assert.equal(choices(p)[0].id, 'moisturising-day-cream-2')
  const images = new Set([webpHash(pictureSrc(installed.dagcreme.image), p.slug)])
  for (const [id, [file, label, size, hash]] of Object.entries(creams)) {
    const option = choices(p).find((o) => o.id === id)
    assert.equal(option?.label, label, id)
    assert.equal(option.size, size, id)
    const path = '/ontwerpen/' + file
    assert.equal(designFile(p, id), path, id + ' — controleer de volgorde van de varianten')
    assert.equal(webpHash(path, id), hash, 'Afwijkende SHA-256 voor ' + id)
    images.add(hash)
  }
  assert.equal(images.size, 3, 'De dagcrèmes hebben geen drie verschillende productbeelden')
})

test('Alleen de 179 volledige uitvoeringen hebben hun eigen etiket, inhoud en verifieerbaar WebP-bestand', () => {
  assert.ok(
    existsSync(manifest),
    'tests/ontwerpen.json ontbreekt. Rond de productbeelden en het manifest af.',
  )
  const labels = JSON.parse(readFileSync(manifest, 'utf8'))
  assert.equal(options.length, 179)
  assert.deepEqual(Object.keys(labels).sort(), options.map(([, o]) => o.id).sort(), 'Afwijkende variant-id’s')
  const files = new Set(Object.values(creams).map(([file]) => file))
  const hashes = new Set(Object.values(creams).map(([, , , hash]) => hash))
  for (const [p, o] of options) {
    const [key, name, variant, size, hash] = labels[o.id]
    const path = '/ontwerpen/' + key + '.webp'
    const message = p.slug + ' · ' + o.id
    assert.match(key, /^[a-z0-9-]+$/, message)
    assert.equal(
      designFile(p, o.id),
      path,
      message + ' — controleer de volgorde van de varianten en de etiketten',
    )
    assert.equal(pictureSrc(path), path, message)
    // The mini sachet shows the base name. A gift box shows its product count.
    const expected = p.group === 'minis' ? p.name.replace(/^Mini (.)/, (_, c) => c.toUpperCase()) : p.name
    assert.equal(name, expected, message)
    // The archived concept artwork used a weight for these four packs.
    // Keep checking those exact files, but require the actual Selfnamed pack for display.
    const countLabel = {
      'oogpatches-cafeine-vitamine-c': '7 paar',
      'frisse-oogpatches': '7 paar',
      'hydrogel-oogpatches': '7 paar',
      'lipmasker-hyaluronzuur': '7 maskers',
    }[p.slug]
    if (countLabel) {
      assert.equal(o.label, countLabel)
      assert.equal(o.size, countLabel)
      assert.equal(prices[o.id].size, countLabel)
      assert.equal(catalogPicture(path), '/productfotos/' + p.slug + '/0.jpg')
      assert.equal(studioViews(path, name)[1].src, '/productfotos/' + p.slug + '/1.jpg')
      assert.ok(require('../lib/collectie/campaign-catalog.json')[p.slug]?.length)
    }
    assert.equal(variant, countLabel ? '7 g' : o.label, message)
    const count = o.parts?.length || Number(/^(\d+) stuks$/.exec(o.size)?.[1])
    const content = p.group === 'sets' ? count + ' producten' : o.size
    assert.ok(p.group === 'sets' ? count > 0 : o.size.trim(), message)
    assert.equal(size, countLabel ? '7 g' : content, message)
    assert.ok(!files.has(key + '.webp'), 'Dubbele bestandsnaam voor ' + message)
    files.add(key + '.webp')
    assert.equal(webpHash(path, message), hash, 'Afwijkende SHA-256 voor ' + message)
    assert.ok(!hashes.has(hash), 'Identiek productbeeld voor ' + message)
    hashes.add(hash)
  }
  assert.deepEqual(
    readdirSync(join(publicDir, 'ontwerpen'))
      .filter((f) => /\.webp$/i.test(f))
      .sort(),
    [...files].sort(),
  )
})

test('Mini links, search and pack counts agree for each published sachet set', () => {
  const minis = previews.filter(p => p.group === 'minis')
  assert.equal(minis.length, 10)
  const index = previews.map(p => productSearchPage(p))
  for (const p of minis) {
    const [option] = choices(p)
    const expected = '5 × ' + option.size
    const reference = readyChoices(bySlug.get(p.larger)).flatMap(o => o.also).find(x => x.style === 'mini')
    assert.equal(reference.href, '/products/' + p.slug)
    assert.equal(reference.detail, expected)
    assert.equal(prices[option.id].size, expected)
    const total = parseInt(option.size, 10) * 5
    for (const term of [option.size, expected, '5x' + option.size, total + ' ml', '5 zakjes']) {
      const match = searchPages(index, searchTerms(p.name + ' ' + term)).find(x => x.path === reference.href)
      assert.equal(match?.size, expected, p.slug + ' ' + term)
    }
  }
})
