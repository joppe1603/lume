import { designFile } from './beeld'
import items from './artikelen.json'
import packs from './keuzeprijzen.json'
import routines from './routines.json'
export type Choice = {
  id: string
  label: string
  size: string
  packSize?: string
  ingredients: string[]
  incomplete?: boolean
  swatch?: string
  parts?: string[]
  pair?: string
}
export type Product = {
  slug: string
  name: string
  intro: string
  group: string
  section: string
  photo: number
  options: Choice[]
  links: string[]
  guide: string
  larger?: string
}
export type MatchingLink = {
  href: string
  name: string
  detail: string
  photo: string
  style: 'mini' | 'large' | 'box' | 'scent' | 'part' | 'tone'
}
export type MatchedChoice = Choice & { inside: MatchingLink[]; also: MatchingLink[] }

export type Routine = (typeof routines)[number]
export type Group = {
  slug: string
  name: string
  title: string
  intro: string
  photo: number
  picks: string[]
}
export const groups: Group[] = [
  {
    slug: 'gezicht',
    name: 'Gezicht',
    title: 'Gezichtsverzorging',
    intro: 'Van reinigingsmelk tot nachtcrème. Kies een textuur die je graag op je huid voelt.',
    photo: 0,
    picks: ['vitamine-c-serum', 'nachtcreme-zonder-parfum', 'reinigingsmelk', 'peptidenserum'],
  },
  {
    slug: 'haar',
    name: 'Haar',
    title: 'Haarverzorging',
    intro: 'Begin bij je hoofdhuid. Kies daarna wat je lengtes, punten of krullen nodig hebben.',
    photo: 1,
    picks: ['krullenshampoo', 'krullenverzorging-3-in-1', 'krullenmist', 'keratine-conditioner'],
  },
  {
    slug: 'lichaam',
    name: 'Lichaam',
    title: 'Lichaamsverzorging',
    intro: 'Voor aan de wastafel, onder de douche en na een lang bad.',
    photo: 2,
    picks: ['hand-en-bodywash', 'handcreme', 'omega-lichaamsolie', 'lichaamsserum'],
  },
  {
    slug: 'make-up',
    name: 'Make-up',
    title: 'Make-up',
    intro: 'Vergelijk je ondertoon, kies je dekking en vind de kleur waarmee je de deur uit wilt.',
    photo: 3,
    picks: ['foundation-peptiden', 'matte-lippenstift', 'mascara', 'cc-stick-ceramiden'],
  },
  {
    slug: 'sets',
    name: 'Cadeaus',
    title: 'Cadeaugids',
    intro: 'Stel zelf een cadeau samen. Kies een combinatie voor huid, haar of bad en bekijk welke onderdelen je los kunt bestellen.',
    photo: 4,
    picks: ['krullen-set', 'hydratatie-set', 'bruisballen-trio', 'warm-spices-set'],
  },
  {
    slug: 'huis',
    name: 'Thuis',
    title: 'Geuren voor thuis',
    intro: 'Van groene mosgeur tot lavendel. Kies een kaars voor je favoriete plek in huis.',
    photo: 5,
    picks: ['geurkaars-sojawas'],
  },
  {
    slug: 'minis',
    name: 'Mini’s',
    title: 'Verzorging in miniformaat',
    intro:
      'Voor één nacht weg of om eerst de textuur te ontdekken. Bij elke mini vind je het grotere formaat.',
    photo: 6,
    picks: ['mini-keratine-shampoo', 'mini-nachtcreme', 'mini-peptidenserum', 'mini-olie-naar-melk'],
  },
]
// A public lookbook is independent of WooCommerce ordering. The catalog flag
// affects discovery only. It never grants checkout, stock, price or dispatch.
export const collectionPreview = process.env.MAUYI_COLLECTION_PREVIEW !== '0'
export const installed: Record<string, { image: string; detail: string; price: string }> = {
  'jelly-serum': { image: 'flacon-en-doos', detail: '30 ml', price: '€39' },
  dagcreme: { image: 'dagcreme-pomp', detail: '50 ml', price: '€36' },
  reinigingsmelk: { image: 'reinigingsmelk', detail: '190 ml', price: '€32' },
}
export const isInstalled = (p: Product) => Object.hasOwn(installed, p.slug)
// Keep the sachet size for the physical label and the whole sellable pack for shopping.
const sizes: Record<string, { size: string }> = packs
export const products: Product[] = items.filter((p) => isInstalled(p) || collectionPreview)
  .map(p => p.group !== 'minis' ? p : {
    ...p,
    options: p.options.map(o => ({ ...o, packSize: sizes[o.id]?.size })),
  })
export const departments = groups.filter((g) => products.some((p) => p.group === g.slug))
export const previews = products.filter((p) => !isInstalled(p))
export const bySlug = new Map(products.map((p) => [p.slug, p]))
export function productLinks(slugs: string[]) {
  return Array.from(new Set(slugs))
    .map((s) => bySlug.get(s))
    .filter((p): p is Product => !!p)
}
export function groupItems(g: Group) {
  return productLinks([...g.picks, ...products.filter((p) => p.group === g.slug).map((p) => p.slug)])
}
export const guideList = routines.filter((r) => collectionPreview || ['ochtend', 'avond'].includes(r.slug))
export const primaryGuide = (p: Product) => guideList.find((g) => g.slug === p.guide)
export const onwardGuides = (r: Routine) =>
  r.next.map((s) => guideList.find((g) => g.slug === s)).filter((g): g is Routine => !!g)
export const forGroup = (group: Group) =>
  guideList.filter((g) => g.group === group.slug || (g.slug === 'baby' && group.slug === 'haar'))
export const catalogHighlights = guideList.filter(
  (r) =>
    ['ochtend', 'krullen', 'lichaam', 'tint-kiezen', 'cadeau', 'geur', 'toilettas'].includes(r.slug) ||
    !collectionPreview,
)
export const productUrl = (p: Product) => '/products/' + p.slug
export const groupUrl = (g: Group) => '/shop/' + g.slug
export const guideUrl = (r: Routine) => '/routine/' + r.slug

// Slugs identify product families. One external SKU may cover several shades.
// Match only the exact catalog option. No part of this lookup creates a checkout line.
const variants = new Map<string, { product: Product; option: Choice }>()
const boxes = new Map<string, string[]>()
const minis = new Map<string, Product>()
for (const product of products) {
  if (product.larger) minis.set(product.larger, product)
  for (const option of product.options) {
    if (option.incomplete) continue
    variants.set(option.id, { product, option })
    for (const id of option.parts || []) boxes.set(id, [...(boxes.get(id) || []), option.id])
  }
}

function optionLink(id: string, style: MatchingLink['style']): MatchingLink | undefined {
  const match = variants.get(id)
  if (!match) return
  const { product, option } = match
  const multi = product.options.length > 1
  const base = productUrl(product)
  const href = base + (multi ? '?variant=' + encodeURIComponent(id) : '')
  const detail =
    product.slug === 'geurkaars-sojawas' && style === 'part'
      ? option.label.split(' · ')[0]
      : multi
        ? option.label
        : option.packSize || option.size
  return {
    href,
    name: product.name,
    detail,
    style,
    photo:
      product.slug === 'dagcreme' && option.id !== 'moisturising-day-cream-2'
        ? designFile(product, option.id)
        : (installed[product.slug]?.image ?? designFile(product, option.id)),
  }
}
export function readyChoices(p: Product): MatchedChoice[] {
  const mini = minis.get(p.slug)
  const larger = p.larger && bySlug.get(p.larger)
  return p.options
    .filter((o) => !o.incomplete)
    .map((o) => {
      const inside = (o.parts || []).map((id) => optionLink(id, 'part')).filter((x): x is MatchingLink => !!x)
      const also: MatchingLink[] = []
      function add(link?: MatchingLink) {
        if (link && !also.some((l) => l.href === link.href)) also.push(link)
      }
      if (larger && larger.options.length === 1) add(optionLink(larger.options[0].id, 'large'))
      if (mini) add(optionLink(mini.options[0].id, 'mini'))
      if (o.pair) add(optionLink(o.pair, 'scent'))
      // Shade numbers are different across formulas. Only a full shade name can lead to another swatch.
      if (p.slug === 'foundation-peptiden' || p.slug === 'concealer') {
        const partner = bySlug.get(p.slug === 'concealer' ? 'foundation-peptiden' : 'concealer')
        const text = (option: Choice) => option.label.replace(/^\d+\s+/, '').toLowerCase()
        const same = partner?.options.find((x) => !x.incomplete && text(x) === text(o))
        if (same) add(optionLink(same.id, 'tone'))
      }
      const best = boxes.get(o.id)?.[0]
      if (best) add(optionLink(best, 'box'))
      return { ...o, inside, also }
    })
}
export function related(p: Product) {
  // A set already links to its exact components. Show comparable gift options separately.
  if (p.group === 'sets' && p.options.some((o) => o.parts?.length)) {
    return products
      .filter((other) => other.group === 'sets' && other.section === p.section && other.slug !== p.slug)
      .sort(
        (a, b) =>
          b.links.filter((x) => p.links.includes(x)).length -
          a.links.filter((x) => p.links.includes(x)).length,
      )
      .slice(0, 2)
  }
  return productLinks(p.links)
    .filter((x) => x.slug !== p.slug)
    .slice(0, 4)
}
export const shopLinks = departments.map((g) => [groupUrl(g), g.name])
export const shortSize = (p: Product) => {
  const options = p.options.filter((x) => !x.incomplete)
  return (
    installed[p.slug]?.detail ||
    (options.length === 1
      ? options[0].size
      : options.length + (p.group === 'make-up' ? ' tinten' : ' varianten'))
  )
}
export const viaLabel = (p: Product) =>
  [p.section, ...p.options.map((v) => v.label), ...p.options.flatMap((v) => v.ingredients)].join(' ')
