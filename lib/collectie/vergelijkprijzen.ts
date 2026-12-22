import { studioViews } from './atelier'
import { designFile } from './beeld'
import { bySlug, productUrl } from './index'
import { packageMeasure } from '../eenheidsprijs'
import { liveCatalog } from '../live-catalog'
import { productData } from './productdata'

export type PricedChoice = {
  slug: string
  name: string
  href: string
  price: number
  ml: number
  photo?: string
}

export async function comparisonPrices(slugs: string[]): Promise<PricedChoice[]> {
  const sales = await liveCatalog()
  return slugs.flatMap(slug => {
    const p = bySlug.get(slug)
    if (!p || !sales.ok) return []
    const { initialId, schema } = productData(p, sales)
    if (!initialId || !schema) return []
    const { size, price } = sales.preview[initialId]
    const measure = packageMeasure(size)
    if (measure?.unit !== 'ml') return []
    const variant = p.options.length > 1 ? p.options.find(o => o.id === initialId) : undefined
    return [{
      slug,
      photo: studioViews(designFile(p, initialId), p.name)[0]?.src,
      name: p.name + (variant ? ' · ' + variant.label : ''),
      href: productUrl(p) + (variant ? '?variant=' + encodeURIComponent(variant.id) : ''),
      price,
      ml: measure.amount,
    }]
  })
}
