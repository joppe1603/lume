import { JellyStore } from '@/components/jelly/Store'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'
import { jellySalesOpen } from '@/lib/jelly-service'
import { pageMetadata, PRODUCT_IMAGE, SITE_URL } from '@/lib/site-metadata'

export const metadata = pageMetadata(
  JELLY_URL,
  'Jelly Serum met hyaluronzuur · 30 ml',
  'Ontdek de ingrediënten en het gebruik van MAUYI Jelly Serum. €52 voor 30 ml inclusief bezorging in Nederland.',
)

export default async function Product() {
  const sales = await jellySalesOpen()
  const url = SITE_URL + JELLY_URL
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': url + '#product',
    name: 'MAUYI Jelly Serum',
    description: 'Licht gelserum met hyaluronzuur, glycerine en Sodium PCA in een glazen flacon van 30 ml.',
    sku: 'MAU-JELLY-30',
    size: '30 ml',
    image: SITE_URL + PRODUCT_IMAGE,
    brand: { '@type': 'Brand', name: 'MAUYI' },
    url,
    offers: {
      '@type': 'Offer', url, price: JELLY_PRICE, priceCurrency: 'EUR',
      availability: sales ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }}/>
    <JellyStore sales={sales}/>
  </>
}
