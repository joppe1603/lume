import { productUrl, type Product } from './index'
import { JELLY_PRICE, jellyOffer, selectionPath } from '../jelly'
import { canOrder, type Offers } from '../offer-state'
import type { LiveCatalog } from '../live-catalog'
import priceMap from './keuzeprijzen.json'

const registered: Record<string, { size: string; price: number }> = priceMap
const sets = [['single', 'none'], ['duo', 'none'], ['trio', 'none'], ['single', 'both']] as const

export type VariantLink = { href: string; label: string; swatch?: string }
export type VariantRow = { slug: string; name: string; links: VariantLink[] }

export function variantRows(products: Product[], sales: LiveCatalog, offers: Offers): VariantRow[] {
  if (!sales.ok) return []
  return products.flatMap((p): VariantRow[] => {
    const choices = p.options.filter(o => !o.incomplete)
    const jelly = p.slug === 'jelly-serum'
    if (choices.length < 2 && !jelly) return []
    const links: VariantLink[] = []
    if (jelly) {
      if (sales.prices['bioactive-prebiotics-jelly-serum'] !== JELLY_PRICE) return []
      for (const [pack, extras] of sets) {
        if (!canOrder(offers, pack, extras)) continue
        const deal = jellyOffer(pack, extras)
        links.push({
          href: selectionPath(pack, extras),
          label: extras === 'both' ? deal.contents : deal.volume,
        })
      }
    } else {
      for (const { id, label, swatch } of choices) {
        const match = registered[id]
        const current = sales.preview[id]
        if (!match || !current || current.price !== match.price || current.size !== match.size ||
            sales.prices[id] !== match.price) continue
        links.push({ href: productUrl(p) + '?variant=' + encodeURIComponent(id), label, swatch })
      }
    }
    return links.length > 1 ? [{ slug: p.slug, name: p.name, links }] : []
  })
}
