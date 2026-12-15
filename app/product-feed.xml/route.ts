import { jellyStatus } from '@/lib/jelly-service'
import { merchantFeed } from '@/lib/merchant-feed'

export const revalidate = 60

export async function GET() {
  const { sales, offers } = await jellyStatus()
  return new Response(merchantFeed(sales, offers), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
