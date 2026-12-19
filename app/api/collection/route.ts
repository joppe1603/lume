import { liveCatalog } from '@/lib/live-catalog'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { preview, prices } = await liveCatalog()
  return Response.json({ preview, prices }, {
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  })
}
