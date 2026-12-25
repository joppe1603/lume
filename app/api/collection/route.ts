import { liveCatalog } from '@/lib/live-catalog'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { preview, prices, deal = null } = await liveCatalog()
  return Response.json({ preview, prices, deal }, {
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  })
}
