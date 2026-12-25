import { cache } from 'react'
import { jellySalesOpen, jellyService } from './jelly-service'
import { JELLY_PRICE, PRODUCTS, type JellyExtras } from './jelly'
import approved from './collectie/keuzeprijzen.json'
import numbers from './collectie/artikelnummers.json'
import { readDeal, type Deal } from './startactie'

type Preview = { name: string; price: number; size: string; extra?: string | null }
export type LiveCatalog = { prices: Record<string, number>; preview: Record<string, Preview>; ok: boolean; deal?: Deal | null }

const skuByVariant: Record<string, string> = numbers
export function sellerSku(variant: string): string | undefined {
  return Object.hasOwn(skuByVariant, variant) ? skuByVariant[variant] : undefined
}

const registered: Record<string, { price: number; size: string }> = approved

// Search listings and on-page offers must agree on the exact sellable pack.
export function verifiedListing(catalog: LiveCatalog, id: string) {
  if (!catalog.ok || !sellerSku(id)) return
  const listing = catalog.preview[id]
  const price = catalog.prices[id]
  const expected = registered[id]
  if (!listing || !expected || !Number.isFinite(price) || price <= 0 ||
      price !== expected.price || price !== listing.price || listing.size !== expected.size) return
  return listing
}

export function verifiedJellyPack(catalog: LiveCatalog, extras: JellyExtras) {
  const jelly = verifiedListing(catalog, 'bioactive-prebiotics-jelly-serum')
  if (jelly?.price !== JELLY_PRICE || jelly.size !== '30 ml') return false
  const parts = { milk: 'gentle-cleansing-milk', cream: 'moisturising-day-cream-2' }
  for (const key of ['milk', 'cream'] as const) {
    if (extras !== 'both' && extras !== key) continue
    const part = verifiedListing(catalog, parts[key])
    if (part?.price !== PRODUCTS[key].price || part.size !== PRODUCTS[key].ml + ' ml') return false
  }
  return true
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
    const deal = open ? readDeal(data.deal) : null
    return { preview, prices, deal, ok: open && dictionary(live) && Object.keys(prices).length > 0 }
  } catch {
    return empty
  }
})
