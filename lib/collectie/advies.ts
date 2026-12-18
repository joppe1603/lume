import profiles from './zoekprofielen.json'
import face from './advies/gezicht.json'
import care from './advies/verzorging.json'
import sets from './advies/sets.json'
import { bySlug, departments, previews, productUrl, shortSize, type Product } from './index'
import { pageMetadata } from '@/lib/site-metadata'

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
    pages: editorialProducts
      .filter((p) => p.group === group.slug)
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

export function productGuideMeta(p: Product) {
  const a = guidance(p)
  const detail = p.group === 'sets' ? 'Cadeauset ' + (giftType[p.section] || 'verzorging') : detailLabel(p)
  const profile = profiles[p.slug as keyof typeof profiles]
  const title = profile?.title ?? p.name
  const heading = detail && !title.includes(detail) && title.length + detail.length < 48
    ? title + ' · ' + detail
    : title
  const about = a ? [p.intro, a.question].join(' ') : p.intro
  const description = (profile?.description ?? (about.length <= 135 ? about : p.intro)) + ' Ontwerp van MAUYI.'
  return {
    ...pageMetadata(productUrl(p), heading, description, '/collectie/kaart/' + p.slug),
    robots: { index: hasGuide(p), follow: true },
  }
}
