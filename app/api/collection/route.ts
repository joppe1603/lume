import { jellySalesOpen, jellyService } from '@/lib/jelly-service'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const result = await fetch(jellyService('collection'), {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4500),
    })
    if (result.ok) {
      const { prices, preview } = await result.json()
      const live = prices && !Array.isArray(prices) && (await jellySalesOpen())
      return Response.json({ preview, prices: live ? prices : {} }, { headers: { 'Cache-Control': 'no-store' } })
    }
  } catch {
    // Preserve the local selection when WooCommerce is unreachable.
  }
  return Response.json({ prices: {} })
}
