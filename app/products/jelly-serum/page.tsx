import { JellyStore } from '@/components/jelly/Store'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'
import { jellySalesOpen } from '@/lib/jelly-service'
import { pageMetadata, PRODUCT_IMAGE, SITE_URL } from '@/lib/site-metadata'

export const metadata = pageMetadata(
  JELLY_URL,
  'Jelly Serum met hyaluronzuur · 30 ml · €52 incl. bezorging',
  'MAUYI Jelly Serum: lichte gel met twee vormen hyaluronzuur, glycerine en fermentlysaat. 30 ml voor €52 inclusief bezorging. Betaal €26 nu en €26 na levering.',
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
    image: [SITE_URL + PRODUCT_IMAGE, SITE_URL + '/jelly/achterzijde.webp', SITE_URL + '/jelly/campagne.webp'],
    category: 'Gezichtsserum',
    countryOfOrigin: 'LV',
    brand: { '@type': 'Brand', name: 'MAUYI' },
    url,
    offers: {
      '@type': 'Offer', url, price: JELLY_PRICE, priceCurrency: 'EUR',
      availability: sales ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'MAUYI' },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'EUR' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'NL' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 4, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 3, unitCode: 'DAY' },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'NL',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
      },
    },
  }
  const breadcrumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: 'Jelly Serum', item: url },
    ],
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }}/>
    <JellyStore sales={sales}/>
  </>
}
