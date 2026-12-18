import catalog from './campaign-catalog.json'

const stories: Record<string, string[][]> = catalog
const base = '/kassa/wp-content/uploads/mauyi-stories-19/'

export function campaignThumb(src: string) {
  return src.startsWith(base) ? src.replace(/\.webp$/, '-sm.webp') : src
}

export function campaignViews(photo: string, product: string) {
  const key = /^\/ontwerpen\/([a-z0-9-]+)\.webp$/.exec(photo)?.[1]
  if (!key || !Object.hasOwn(stories, key)) return []
  return stories[key].map(([hash, alt], i) => ({
    title: i ? 'In gebruik' : 'Campagne',
    src: base + key + '-' + i + '-' + hash + '.webp',
    alt: alt || product,
    studio: true as const,
  }))
}
