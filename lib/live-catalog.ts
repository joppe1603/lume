import { cache } from 'react'
import { jellySalesOpen, jellyService } from './jelly-service'
import numbers from './collectie/artikelnummers.json'

type Preview = { name: string; price: number; size: string; extra?: string | null }
export type LiveCatalog = { prices: Record<string, number>; preview: Record<string, Preview>; ok: boolean }

const skuByVariant: Record<string, string> = numbers
export function sellerSku(variant: string): string | undefined {
  return Object.hasOwn(skuByVariant, variant) ? skuByVariant[variant] : undefined
}

function dictionary(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

// A supplier design and a locally known SKU are never evidence of stock.
// Share exactly one Woo availability snapshot between the page and its metadata.
export const liveCatalog = cache(async function liveCatalog(): Promise<LiveCatalog> {
  const empty = { preview: {}, prices: {}, ok: false }
  try {
    const [response, open] = await Promise.all([
      fetch(jellyService('collection'), { next: { revalidate: 60 }, signal: AbortSignal.timeout(4500) }),
      jellySalesOpen(),
    ])
    if (!response.ok) return empty
    const data = await response.json()
    if (!dictionary(data) || !dictionary(data.preview)) return empty
    const preview: LiveCatalog['preview'] = {}
    const prices: LiveCatalog['prices'] = {}
    const live = data.prices
    for (const [variant, row] of Object.entries(data.preview)) {
      if (
        !sellerSku(variant) ||
        !dictionary(row) ||
        typeof row.name !== 'string' ||
        typeof row.size !== 'string'
      )
        continue
      if (typeof row.price !== 'number' || !Number.isFinite(row.price) || row.price <= 0) continue
      preview[variant] = {
        name: row.name,
        price: row.price,
        size: row.size,
        extra: typeof row.extra === 'string' ? row.extra : null,
      }
      if (open && dictionary(live) && live[variant] === row.price) prices[variant] = row.price
    }
    return { preview, prices, ok: open && dictionary(live) && Object.keys(prices).length > 0 }
  } catch {
    return empty
  }
})
