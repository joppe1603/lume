import catalog from './campaign-catalog.json'
import designs from './campaign-designs.json'

const stories: Record<string, string[][]> = catalog
const concepts: Record<string, string[][]> = designs
const base = '/kassa/wp-content/uploads/mauyi-stories-19/'

export function campaignThumb(src: string) {
  return src.startsWith(base) ? src.replace(/\.webp$/, '-sm.webp') : src
}

// The image sitemap only lists published gallery images, never concept designs.
export function campaignViews(photo: string, product: string, includeConcepts = true) {
  const key = /^\/ontwerpen\/([a-z0-9-]+)\.webp$/.exec(photo)?.[1]
  if (!key) return []
  const concept = !Object.hasOwn(stories, key)
  if (concept && (!includeConcepts || !Object.hasOwn(concepts, key))) return []
  const images = concept ? concepts[key] : stories[key]
  return images.map(([hash, alt], i) => ({
    title: concept ? (i ? 'Concept in gebruik' : 'Conceptbeeld') : i ? 'In gebruik' : 'Campagne',
    src: base + key + '-' + i + '-' + hash + '.webp',
    alt: concept ? 'Conceptbeeld van ' + product + '. ' + alt : alt || product,
    studio: true as const,
  }))
}
