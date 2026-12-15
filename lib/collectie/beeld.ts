import type { Product } from './index'

// The public filename follows the ordered, complete variant list. The label manifest and tests
// catch any catalogue reorder before publishing. No query parameter is used as an image path.
export function designFile(p: Product, id?: string) {
  const pos = id ? p.options.filter((o) => !o.incomplete).findIndex((o) => o.id === id) : 0
  return '/ontwerpen/' + p.slug + (pos > 0 ? '-v' + (pos + 1) : '') + '.webp'
}

export function pictureSrc(photo: string) {
  return photo.startsWith('/ontwerpen/') ? photo : '/jelly/' + photo + '.webp'
}
