import store from './studio-store.json'
import catalog from './campaign-catalog.json'

const stories: Record<string, string[][]> = catalog
const base = '/kassa/wp-content/uploads/mauyi-stories-19/'

export function campaignThumb(src: string) {
  return src.startsWith(base) ? src.replace(/\.webp$/, '-sm.webp') : src
}

export function campaignViews(photo: string, product: string) {
  const key = /^\/ontwerpen\/([a-z0-9-]+)\.webp$/.exec(photo)?.[1]
  if (!key || !Object.hasOwn(store, key)) return []
  if (Object.hasOwn(stories, key)) {
    return stories[key].map(([hash, alt], i) => ({
      title: i ? 'In gebruik' : 'Campagne',
      src: base + key + '-' + i + '-' + hash + '.webp',
      alt,
      studio: true as const,
    }))
  }
  return ['Aan zee', 'Avondlicht'].map((title, i) => ({
    title,
    src: '/kassa/wp-content/uploads/mauyi-editorial-26/' + key + '-' + i + '.webp',
    alt: product + (i ? ' op marmer in warm avondlicht' : ' op een stenen terras aan zee'),
    studio: true as const,
  }))
}
