import { JELLY_URL } from './jelly'

type Page = { path: string; label: string }
export type SearchPage = Page & {
  keywords?: string
  photo?: number | string
  options?: { label: string; id: string }[]
}
export type SearchResult = SearchPage & { variant?: string }

const topics: Record<string, string> = {
  '/shop': 'producten assortiment winkel',
  '/shop/gezicht': 'gezicht skincare huidverzorging gezichtsverzorging',
  '/shop/lichaam': 'lichaam body bad douche lichaamsverzorging',
  '/shop/haar': 'haar haarproducten hair haarverzorging',
  '/shop/make-up': 'makeup cosmetica make up',
  '/shop/sets': 'cadeau kado geschenk cadeaus sets cadeausets cadeaupakket giftbox geschenkset',
  '/shop/minis': 'mini minis reisformaat klein reisverpakking sachet reisproducten',
  '/shop/huis': 'kaarsen geurkaarsen huis thuis interieurgeur',
  '/products/krullenshampoo': 'krulshampoo shampoo krullen curly hair',
  '/products/krullenmist': 'krulspray krullenspray spray krullen',
  '/products/krullenverzorging-3-in-1': 'krulmasker krullenmasker conditioner krullen',
  '/products/krullen-set': 'krullenset krulset krullen cadeauset',
  '/products/droogshampoo': 'dry shampoo',
  '/products/keratine-leave-in': 'leavein leave in spray',
  '/products/hand-en-bodywash': 'handzeep douchegel douchezeep body wash',
  '/products/handcreme': 'hand cream handbalsem',
  '/products/bodycreme-ureum-panthenol': 'lichaamscreme bodylotion body cream',
  '/products/foundation-peptiden': 'makeup make up foundation teint',
  '/products/cc-stick-ceramiden': 'ccstick make up kleur',
  '/products/matte-lippenstift': 'lipstick lippenstift lipkleur',
  '/products/tweefasen-makeup-remover': 'oogmakeup remover make up verwijderen',
  '/products/geurkaars-sojawas': 'geurkaars kaars geurkaarsen sojakaars',
  '/products/olie-naar-melk': 'reinigingsolie cleanser cleansing oil',
  '/products/bruisbal': 'badbruisbal bath bomb badbom',
  '/routine/ochtend': 'ochtendroutine ochtendset volgorde combineren',
  '/routine/tint-kiezen': 'kleuradvies ondertoon tint vinden',
  [JELLY_URL]:
    'mauyi gezichtsserum kopen bestellen prijs 52 euro kosten beschikbaarheid voorraad verkrijgbaar verpakking flacon etiket pipet doosje inhoud',
  [JELLY_URL + '?set=duo']:
    'duo samen pakket cadeau kado cadeaugeven delen 2 flacons voordeel bundel set prijs 94 euro 47',
  [JELLY_URL + '?set=trio']:
    'trio delen voordeliger voordeel 3 drie flacons samen pakket prijs per stuk 132 44',
  [JELLY_URL + '?extra=both']:
    'routine set bundel alles reiniger melk reinigingsmelk jelly serum dagcreme 110 cadeau',
  '/products/reinigingsmelk':
    'reinigings melk cleanser cleansing milk gezichtsreiniger gezicht make up reinigen verwijderen ingredienten pompflacon 26',
  '/products/dagcreme':
    'gezichtscreme dag creme day cream hyaluronzuur bisabolol moisturizer normale droge huid pompflacon 36',
  '/routine': 'aanbrengen volgorde gebruik gebruiken ochtend avond gezicht reinigen creme onder spf',
  '/ingredients':
    'ingredienten inci parfum geur geurstoffen patchoeli alcohol glycerine sodium pca samenstelling allergenen',
  '/science': 'dikte textuur gel jelly viscositeit',
  '/serumtest': 'huidtest advies huidtype keuzehulp quiz testen vragen routinekaart bewaren downloaden',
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
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function searchTerms(value: string) {
  const clean = normalize(value)
  return clean ? clean.split(' ') : []
}

export function matchesPage(page: Page, terms: string[], group = '') {
  if (!terms.length) return true
  const text = pageText(page, group)
  return terms.every((term) => text.includes(term))
}

function pageText(page: Page, group = '') {
  return normalize([page.label, page.path, topics[page.path], group].join(' '))
}

// Search within a single variant, so words from two different shades never create a false match.
export function searchPages(pages: SearchPage[], terms: string[]): SearchResult[] {
  if (!terms.length) return []
  const query = terms.join(' ')
  const hits: { result: SearchResult; rank: number }[] = []
  for (const page of pages) {
    const title = normalize(page.label.split(' · ')[0])
    const slug = normalize(page.path.split('/').pop() || '')
    const text = pageText(page, page.keywords)
    const extra = terms.filter((word) => !text.includes(word))
    let result: SearchResult = page
    let hasVariant = false
    if (extra.length) {
      if (!page.options) continue
      const choices = page.options.filter((option) => {
        const label = normalize(option.label)
        return extra.every((word) => label.includes(word))
      })
      if (!choices.length) continue
      if (choices.length === 1) {
        const choice = choices[0]
        result = {
          ...page,
          variant: choice.label,
          path: page.path + '?variant=' + encodeURIComponent(choice.id),
        }
        hasVariant = true
      }
    }
    const product = page.path.startsWith('/products/')
    const category = page.path.startsWith('/shop/')
    const exact = title === query || slug === query
    const nameMatch = terms.every((word) => title.includes(word) || slug.includes(word))
    const rank = exact
      ? 100
      : hasVariant
        ? 95
        : product && nameMatch
          ? title.startsWith(query)
            ? 86
            : 80
          : category && topics[page.path]?.split(' ').includes(query)
            ? 75
            : nameMatch
              ? 65
              : product
                ? 55
                : category
                  ? 45
                  : 35
    hits.push({ result, rank })
  }
  return hits.sort((a, b) => b.rank - a.rank).map(({ result }) => result)
}
