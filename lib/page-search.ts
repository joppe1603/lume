import { designFile } from './collectie/beeld'
import type { Product } from './collectie'

type Page = { path: string; label: string }
export type SearchPage = Page & {
  keywords?: string
  photo?: string
  size?: string
  options?: { label: string; id: string; keywords?: string; size?: string; swatch?: string }[]
}
export type SearchResult = SearchPage & { variant?: string }

const topics: Record<string, string> = {
  '/shop': 'producten assortiment winkel',
  '/shop/gezicht/zonder-parfum': 'parfumvrij parfumvrije creme zonder parfum gezichtscreme dagcreme nachtcreme vergelijken',
  '/shop/gezicht/niacinamide': 'niacinamide kopen serums serum gelcreme creme oogpatches vergelijken',
  '/shop/gezicht/retinol-alternatieven': 'retinol alternatief alternatieven bakuchiol bidens pilosa vergelijken',
  '/shop/gezicht/peptiden': 'peptide peptiden serum dagcreme oogcreme vergelijken',
  '/shop/haar/krullen': 'krullenproducten krullen shampoo verzorging krullenmist conditioner vergelijken',
  '/shop/haar/keratine': 'keratine producten haar shampoo masker conditioner leavein vergelijken',
  '/shop/make-up/teint': 'teint basis foundation concealer cc stick makeup vergelijken',
  '/shop/lichaam/bad-en-douche': 'bad badzout bruisballen bruisbal douchegel vergelijken',
  '/shop/gezicht/serums': 'serum gezichtsserum hyaluronzuur vitamine c peptiden niacinamide vergelijken',
  '/shop/gezicht/gezichtscremes': 'dagcreme gezichtscreme nachtcreme zonder parfum vergelijken',
  '/shop/gezicht/reiniging': 'reiniger gezicht make up verwijderen cleanser reinigen reinigingsolie',
  '/shop/gezicht/toners': 'toner mist glycolzuur salicylzuur',
  '/shop/gezicht/oogverzorging': 'oogcreme oogserum oogpatches vergelijken',
  '/shop/haar/conditioners': 'leavein masker conditioner keratine vergelijken',
  '/shop/haar/shampoo': 'shampoo krullen gevoelige hoofdhuid vergelijken',
  '/shop/haar/hoofdhuid': 'hoofdhuid rozemarijn scrub olie vergelijken',
  '/keuzehulp': 'product kiezen keuze advies zoek hulp routine vinden',
  '/shop/gezicht': 'gezicht skincare huidverzorging gezichtsverzorging',
  '/routine/lichaam': 'lichaamsverzorgingsroutine bodyserum bodycreme lichaamsolie na douchen vergelijken',
  '/shop/lichaam': 'lichaam body bad douche lichaamsverzorging',
  '/shop/haar': 'haar haarproducten hair haarverzorging',
  '/shop/make-up': 'makeup cosmetica make up',
  '/shop/sets': 'cadeau kado geschenk cadeaus sets cadeausets cadeaupakket giftbox geschenkset',
  '/shop/minis': 'mini minis reisformaat klein reisverpakking sachet reisproducten',
  '/shop/huis': 'kaarsen geurkaarsen huis thuis interieurgeur',
  '/products/krullenshampoo': 'krulshampoo shampoo krullen curly hair haar wassen',
  '/products/krullenmist': 'krulspray krullenspray spray krullen',
  '/products/krullenverzorging-3-in-1': 'krulmasker krullenmasker conditioner krullen',
  '/products/krullen-set': 'krullenset krulset krullen cadeauset krullenshampoo krullenmist',
  '/products/keratine-set': 'keratineshampoo conditioner leavein',
  '/products/fresh-escape-set': 'geurkaars bruisbal douchegel',
  '/products/forest-badset': 'geurkaars badzout douchegel',
  '/products/mini-keratine-masker': 'haarmasker',
  '/products/droogshampoo': 'dry shampoo',
  '/products/keratine-leave-in': 'leavein leave in spray',
  '/products/hand-en-bodywash': 'handzeep douchegel douchezeep body wash',
  '/products/handcreme': 'hand cream handbalsem',
  '/products/bodycreme-ureum-panthenol': 'lichaamscreme bodylotion body cream',
  '/products/foundation-peptiden': 'makeup make up foundation teint',
  '/products/cc-stick-ceramiden': 'ccstick make up kleur',
  '/products/matte-lippenstift': 'lipstick lippenstift lipkleur',
  '/products/tweefasen-makeup-remover': 'oogmakeup remover make up verwijderen afhalen',
  '/products/geurkaars-sojawas': 'geurkaars kaars geurkaarsen sojakaars',
  '/products/olie-naar-melk': 'reinigingsolie cleanser cleansing oil',
  '/products/bruisbal': 'badbruisbal bath bomb badbom',
  '/routine/duos': 'duo duos combinaties samen set verzorging haar gezicht lichaam 2 stappen kopen',
  '/routine/ochtend': 'ochtendroutine volgorde combineren reinigen serum dagcreme',
  '/routine/krullen': 'krullen haar wassen shampoo volgorde verzorgen',
  '/routine/toilettas': 'mini reis vakantie meenemen',
  '/routine/avond': 'makeup verwijderen afhalen',
  '/routine/tint-kiezen': 'kleuradvies ondertoon tint vinden',
  '/products/retinol-alternatief-serum': 'gezichtsserum zonder retinol alternatief bidens pilosa jojobaolie serum kopen',
  '/products/jelly-serum': 'gelserum hyaluronzuur prebiotica flacon duo trio',
  '/products/reinigingsmelk':
    'reinigings melk cleanser cleansing milk gezichtsreiniger gezicht make up reinigen verwijderen ingredienten pompflacon 32',
  '/products/dagcreme':
    'gezichtscreme dag creme day cream hyaluronzuur bisabolol moisturizer normale droge huid pompflacon 36',
  '/routine': 'aanbrengen volgorde gebruik gebruiken ochtend avond gezicht reinigen creme onder spf',
  '/ingredients':
    'ingredienten inci parfum geur geurstoffen patchoeli alcohol glycerine sodium pca samenstelling allergenen',
  '/science': 'dikte textuur gel creme olie serum shampoo conditioner viscositeit',
  '/serumtest': 'serumtest serum keuzehulp gezichtsserum huidtype parfum geur textuur vragen routinekaart bewaren downloaden',
  '/hyaluronzuur-serum': 'hyaluronzuur vergelijken prijs per ml parfumvrij tabel merken goedkoper kosten',
  '/retourbeleid':
    'retourneren terugsturen annuleren terugbetaling garantie levertijd levering bezorgen bezorging bezorgkosten verzendkosten pakket nederland',
  '/faq': 'vragen bestelling betalen betaling kassa eenmalig achteraf levering verzenden levertijd',
  '/community': 'klantenservice e-mail mail hulp vraag klacht contact opnemen',
  '/waarom-mauyi': 'over ons merk herkomst letland productie producent',
  '/privacy': 'cookies gegevens voorkeuren afmelden',
}

function normalize(value: string) {
  return value
    .toLocaleLowerCase('nl')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/(\d)[.,](\d)/g, '$1d$2')
    .replace(/(\d)\s*[x×]\s*(?=\d+\s*(?:ml|milliliters?)\b)/g, '$1 ')
    .replace(/(\d)\s*(?:milliliters?|ml)\b/g, '$1ml')
    .replace(/(\d)\s*(?:gram|gr|g)\b/g, '$1g')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b0(\d)\b/g, '$1')
    .replace(/make up/g, 'makeup')
    .replace(/\bleave in\b/g, 'leavein')
    .trim()
}

export function searchTerms(value: string) {
  const clean = normalize(value)
    .replace(/\b(?:kado|kadootje|cadeautje|geschenk|cadeaupakket|cadeauset|giftbox)\b/g, 'cadeau')
    .replace(/\b(?:reizen|reisformaat|reisverpakking|vakantie|onderweg)\b/g, 'reis')
    .replace(/\b(?:krulhaar|krullende?|krul)\b/g, 'krullen')
    .replace(/\b(?:eraf|er af|weghalen|afhalen|weg halen|verwijder)\b/g, 'verwijderen')
    .replace(/\bmakeup weg\b/g, 'makeup verwijderen')
    .replace(/\b(?:parfumvrije?|ongeparfumeerde?)\b/g, 'zonder parfum')
    .replace(
      /\b(?:hoe|haal|ik|zoek|wil|kan|graag|iemand|mijn|mij|je|jouw|een|de|het|met|voor|en|op|van|bij|om|te|welk|welke)\b/g,
      ' ',
    )
    .trim()
  return clean ? Array.from(new Set(clean.split(/\s+/))) : []
}

const applications: Record<string, string> = {
  sets: 'cadeau geschenk set pakket',
  minis: 'mini reis klein sachet toilettas',
  'make-up': 'makeup',
}

// The same lightweight index powers site search and the category filters.
// Keep the full ingredient list and the supplier catalogue out of the client bundle.
export function productSearchPage(p: Product, showOptions = true): SearchPage {
  const options = p.options.filter((o) => !o.incomplete)
  const size = (o: Product['options'][number]) =>
    o.packSize || o.size ||
    (o.parts?.length ? o.parts.length + ' producten' : p.slug === 'bruisballen-trio' ? '3 bruisballen' : '')
  const keywords = [p.section, applications[p.group]]
  if (p.group === 'haar' && p.section !== 'Baard') keywords.push('haar')
  const details = options.map((o) => {
    const sachets = o.packSize?.match(/^(\d+) × (\d+) ml$/)
    const pack = sachets ? [o.packSize, sachets[1] + ' zakjes sachets', Number(sachets[1]) * Number(sachets[2]) + ' ml'] : []
    return [o.size, ...pack, ...o.ingredients].join(' ')
  })
  const shared = details.every((text) => text === details[0])
  if (shared && details.length) keywords.push(details[0])
  if (options.length === 1) keywords.push(options[0].label)
  return {
    path: '/products/' + p.slug,
    label: p.name,
    photo: designFile(p),
    keywords: keywords.join(' '),
    ...(options.length === 1 ? { size: size(options[0]) } : {}),
    ...(showOptions && options.length > 1
      ? {
          options: options.map(({ label, id, swatch }, i) => ({
            label,
            id,
            size: size(options[i]),
            ...(swatch ? { swatch } : {}),
            ...(!shared ? { keywords: details[i] } : {}),
          })),
        }
      : {}),
  }
}

function contains(text: string, word: string) {
  // Match haarolie and olieserum, but not kaolien or exfoliërend.
  if (word === 'olie') return /(?:\bolie|olie\b)/.test(text)
  // 10 is a shade, 10 ml is a size. Neither is a substring search.
  return /^\d/.test(word) || word.length === 1
    ? (' ' + text + ' ').includes(' ' + word + ' ')
    : text.includes(word)
}

export function findPage(page: SearchPage, terms: string[], group = ''): SearchResult | undefined {
  const label = page.options ? page.label.split(' · ')[0] : page.label
  const text = normalize([label, page.path, topics[page.path], page.keywords, group].join(' '))
  const extra = terms.filter((word) => !contains(text, word))
  if (!extra.length) return page
  const choices = page.options?.filter((option) => {
    const details = normalize([option.label, option.keywords].join(' '))
    return extra.every((word) => contains(details, word))
  })
  if (!choices?.length) return
  if (choices.length > 1) return page
  const [choice] = choices
  const index = page.options?.indexOf(choice) ?? 0
  const base = page.path === '/products/dagcreme' ? '/ontwerpen/dagcreme.webp' : page.photo
  const photo =
    index > 0 && base?.startsWith('/ontwerpen/')
      ? base.replace('.webp', '-v' + (index + 1) + '.webp')
      : base
  return {
    ...page,
    photo,
    variant: choice.label,
    path: page.path + '?variant=' + encodeURIComponent(choice.id),
  }
}

export function matchesPage(page: SearchPage, terms: string[], group = '') {
  return !terms.length || !!findPage(page, terms, group)
}

function score(page: SearchResult, terms: string[], query: string) {
  const title = searchTerms(page.label.split(' · ')[0]).join(' ')
  const slug = normalize(page.path.split('/').pop() || '')
  if (title === query || slug === query) return 100
  if (page.variant) return 95
  // Lead to the builder before a pre-filled bundle when someone wants a pairing.
  if (
    page.path === '/routine/ochtend' &&
    terms.includes('serum') &&
    (terms.includes('creme') || terms.includes('dagcreme'))
  )
    return 90
  if (page.path === '/products/tweefasen-makeup-remover' && terms.includes('verwijderen')) return 90
  const product = page.path.startsWith('/products/')
  const category = page.path.startsWith('/shop/')
  const nameMatch = terms.every((word) => contains(title, word) || contains(slug, word))
  if (product && nameMatch) return title.startsWith(query) ? 86 : 80
  if (category && topics[page.path]?.split(' ').includes(query)) return 75
  if (nameMatch) return 65
  return product ? 55 : category ? 45 : 35
}

export function searchPages(pages: SearchPage[], terms: string[]): SearchResult[] {
  if (!terms.length) return []
  const query = terms.join(' ')
  const hits: { result: SearchResult; rank: number }[] = []
  for (const page of pages) {
    const result = findPage(page, terms)
    if (result) hits.push({ result, rank: score(result, terms, query) })
  }
  return hits.sort((a, b) => b.rank - a.rank).map(({ result }) => result)
}
