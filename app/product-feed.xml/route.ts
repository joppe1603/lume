import { jellySalesOpen } from '@/lib/jelly-service'
export const revalidate = 900
export async function GET() {
  const available = await jellySalesOpen()
  const item = available
    ? '<item><g:id>MAU-JELLY-30</g:id><title>MAUYI Jelly Serum 30 ml</title><description>Hydraterend gelserum met hyaluronzuur, glycerine en Sodium PCA.</description><link>https://mauyi.nl/products/jelly-serum</link><g:image_link>https://mauyi.nl/jelly/flacon-en-doos.webp</g:image_link><g:brand>MAUYI</g:brand><g:price>52.00 EUR</g:price><g:availability>in_stock</g:availability><g:condition>new</g:condition><g:shipping><g:country>NL</g:country><g:price>0.00 EUR</g:price></g:shipping></item>'
    : ''
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>MAUYI</title><link>https://mauyi.nl</link><description>Huidverzorging</description>' +
      item +
      '</channel></rss>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  )
}
