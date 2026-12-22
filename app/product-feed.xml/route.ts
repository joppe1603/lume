import { jellyStatus } from '@/lib/jelly-service'
import { liveCatalog } from '@/lib/live-catalog'
import { merchantFeed } from '@/lib/merchant-feed'

export const dynamic = 'force-dynamic'

export async function GET() {
  const [{ sales, offers }, catalog] = await Promise.all([jellyStatus(), liveCatalog()])
  // A transient Woo timeout must not be interpreted by a feed reader as
  // a successful upload declaring every product discontinued.
  if (!catalog.ok)
    return new Response(null, { status: 503, headers: { 'Retry-After': '60', 'Cache-Control': 'no-store' } })
  const xml = merchantFeed(sales, offers, catalog)
  return new Response(xml, {
    headers: {
      'Content-Length': String(Buffer.byteLength(xml, 'utf8')),
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=60',
    },
  })
}
