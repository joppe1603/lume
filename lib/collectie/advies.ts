import profiles from './zoekprofielen.json'
import priceMap from './keuzeprijzen.json'
import { categoryImage } from './themas'
import { studioViews } from './atelier'
import { designFile } from './beeld'
import face from './advies/gezicht.json'
import care from './advies/verzorging.json'
import sets from './advies/sets.json'
import { bySlug, departments, previews, products, isInstalled, productUrl, shortSize, type Product } from './index'
import { pageMetadata, SITE_URL } from '@/lib/site-metadata'

export type Advice = {
  question: string
  answer: string
  alternative: string
  difference: string
  tip: string
}

// Server-only editorial text. The checkout catalogue and the search index are independent.
const copy = new Map<string, Advice>(Object.entries({ ...face, ...care, ...sets }))
export function guidance(p: Product) {
  const advice = copy.get(p.slug)
  if (!advice) return null
  return { ...advice, other: bySlug.get(advice.alternative) }
}
export function hasGuide(p: Product) {
  const a = guidance(p)
  return Boolean(
    a?.other &&
    a.other !== p &&
    a.question &&
    a.answer &&
    a.tip &&
    a.difference &&
    p.options.some((o) => !o.incomplete),
  )
}
export const editorialProducts = previews.filter(hasGuide)
export const catalogueSections = departments
  .map((group) => ({
    title: group.title + ' · productgidsen',
    pages: products
      .filter((p) => p.group === group.slug && (isInstalled(p) || hasGuide(p)))
      .sort((a, b) => a.name.localeCompare(b.name, 'nl'))
      .map((p) => ({ label: p.name, path: productUrl(p) })),
  }))
  .filter((section) => section.pages.length)

export function editorialImage(p: Product) {
  if (p.group === 'minis') return 7
  if (p.group === 'sets' || p.group === 'huis') return 8
  if (p.group === 'make-up') return 5
  if (p.group === 'haar') return p.section === 'Krullen' ? 3 : 4
  if (p.group === 'lichaam') return p.section === 'Bad' ? 6 : /crème|lotion/i.test(p.name) ? 1 : 2
  if (p.section === 'Reiniging' || p.section === 'Toners') return 2
  if (p.section === 'Crèmes' || /crème|masker/i.test(p.name)) return 1
  return 0
}

export function detailLabel(p: Product) {
  const valid = p.options.filter((o) => !o.incomplete)
  const published = valid.filter(o => Object.hasOwn(priceMap, o.id))
  const offers: Record<string, { size: string }> = priceMap
  if (published.length === 1) return offers[published[0].id].size
  if (published.length > 1) {
    if (p.group === 'make-up') return published.length + ' tinten'
    if (p.group === 'huis') return published.length + ' geuren'
    const sizes = Array.from(new Set(published.map(o => offers[o.id].size)))
    if (sizes.length === 1) return sizes[0]
    if (sizes.length === 2) return sizes.join(' of ')
    return published.length + ' uitvoeringen'
  }
  if (valid.length === 1 && valid[0].parts?.length) {
    return valid[0].parts.length + ' producten'
  }
  if (p.group === 'huis') return valid.length + ' geuren'
  return shortSize(p)
}
const giftType: Record<string, string> = {
  Gezicht: 'gezichtsverzorging',
  'Bad en lichaam': 'bad en douche',
  Haar: 'haarverzorging',
}

export function packPreview(p: Product, requested?: string) {
  const options = p.options.filter(o => !o.incomplete && Object.hasOwn(priceMap, o.id))
  const option = options.find(o => o.id === requested) ?? options[0]
  if (!option) return
  const label = options.length > 1 ? option.label : ''
  const detail = option.packSize || [label, option.size && !label.includes(option.size) && option.size].filter(Boolean).join(' · ')
  const name = [p.name, detail].filter(Boolean).join(' · ')
  return studioViews(designFile(p, option.id), name)[0]
}

export function productGuideMeta(p: Product, requested?: string) {
  const preview = packPreview(p, requested)
  const a = guidance(p)
  const detail = p.group === 'sets' ? 'Cadeauset ' + (giftType[p.section] || 'verzorging') : detailLabel(p)
  const profile = profiles[p.slug as keyof typeof profiles]
  const sale = p.options.some(o => !o.incomplete && Object.hasOwn(priceMap, o.id))
  const title = (profile?.title ?? p.name) + (sale ? '' : ' · Gids')
  const heading = detail && !title.includes(detail) && title.length + detail.length < 48
    ? title + ' · ' + detail
    : title
  const about = a ? [p.intro, a.question].join(' ') : p.intro
  const copy = profile?.description ?? about
  const description = sale ? copy : p.group === 'sets'
    ? 'Cadeau-idee. ' + p.intro + ' Bekijk de afzonderlijke producten in deze gids.'
    : 'Productgids. ' + p.intro + ' Vergelijk met andere producten uit de collectie.'
  // Only an explicit, listed choice gets a distinct preview. Never echo tracking
  // parameters or an unknown variant. Search indexing stays on the family URL.
  const choice = p.options.find(o => o.id === requested && !o.incomplete && Object.hasOwn(priceMap, o.id))
  const offers: Record<string, { size: string }> = priceMap
  const size = choice && offers[choice.id].size
  const variantTitle = choice && [p.name, choice.label, size && !choice.label.includes(size) && size]
    .filter(Boolean).join(' · ')
  const path = productUrl(p)
  const meta = pageMetadata(path, variantTitle || heading, description,
    preview?.src ?? (sale ? categoryImage(p) : '/collectie/kaart/' + p.slug), preview?.alt)
  return {
    ...meta,
    ...(choice && { openGraph: { ...meta.openGraph, url: SITE_URL + path + '?variant=' + encodeURIComponent(choice.id) } }),
    robots: { index: hasGuide(p), follow: true },
  }
}
