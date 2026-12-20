import type { LiveCatalog } from '../live-catalog'
import { packageMeasure } from '../eenheidsprijs'
import { productData } from './productdata'
import { bySlug, productUrl, type Product } from './index'
import { formatComparison } from './themas'
import { studioViews } from './atelier'
import { designFile } from './beeld'

function format(p: Product, sales: LiveCatalog) {
  const { initialId: id, schema } = productData(p, sales)
  if (!id || !schema) return
  const listing = sales.preview[id]
  const measure = packageMeasure(listing.size)
  const photo = studioViews(designFile(p, id), p.name)[0]?.src
  if (!photo || !measure || measure.unit !== 'ml') return
  const href = productUrl(p) + (p.options.filter(o => !o.incomplete).length > 1 ? '?variant=' + encodeURIComponent(id) : '')
  return { href, photo, size: listing.size, ml: measure.amount, price: listing.price, name: p.name }
}

// Use only the exact, published mini-to-full matches, at current Woo prices.
export function sizeChoices(minis: Product[], sales: LiveCatalog) {
  if (!sales.ok) return []
  return minis.flatMap(p => {
    const regular = p.larger && bySlug.get(p.larger)
    if (p.group !== 'minis' || !regular) return []
    const comparison = formatComparison(p)
    if (!comparison || comparison !== formatComparison(regular)) return []
    const small = format(p, sales)
    const large = format(regular, sales)
    if (!small || !large || small.ml >= large.ml) return []
    return [{ slug: p.slug, small, large, comparison }]
  })
}

export type SizeChoice = ReturnType<typeof sizeChoices>[number]
