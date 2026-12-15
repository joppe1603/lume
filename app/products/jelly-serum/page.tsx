import { JellyStore } from '@/components/jelly/Store'
import { JELLY_URL, JELLY_PRICE, JELLY_DUO } from '@/lib/jelly'
import { jellySalesOpen } from '@/lib/jelly-service'
import { pageMetadata, PRODUCT_IMAGE, SITE_URL } from '@/lib/site-metadata'

type Props = { searchParams: { set?: string | string[]; via?: string | string[] } }

export function generateMetadata({ searchParams }: Props) {
  if (searchParams.set === 'duo') {
    const meta = pageMetadata(
      JELLY_URL,
      'Jelly Serum voor twee · 2 × 30 ml · €94',
      'Ieder een flacon voor €47. Twee apart verpakte Jelly Serums, samen €94 inclusief bezorging op één Nederlands adres.',
      '/jelly/duo.webp',
    )
    return { ...meta, openGraph: { ...meta.openGraph, url: SITE_URL + JELLY_URL + '?set=duo' } }
  }
  return pageMetadata(
    JELLY_URL,
    'Jelly Serum met hyaluronzuur · 30 ml · €52 incl. bezorging',
    'Een lichte gel met hyaluronzuur en glycerine. Bekijk het etiket, lees hoe je het serum gebruikt en check de beschikbaarheid. €52 voor 30 ml inclusief bezorging.',
  )
}
export default async function Product({ searchParams }: Props) {
  const duo = searchParams.set === 'duo'
  const sales = await jellySalesOpen()
  const url = SITE_URL + JELLY_URL + (duo ? '?set=duo' : '')
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': url + '#product',
    name: duo ? 'MAUYI Jelly Serum · 2 × 30 ml' : 'MAUYI Jelly Serum',
    description: duo
      ? 'Twee glazen flacons van 30 ml met hyaluronzuur, glycerine en Sodium PCA op één adres.'
      : 'Licht gelserum met hyaluronzuur, glycerine en Sodium PCA in een glazen flacon van 30 ml.',
    ...(duo ? {} : { sku: 'MAU-JELLY-30' }),
    size: duo ? '2 × 30 ml' : '30 ml',
    image: [
      ...(duo ? [SITE_URL + '/jelly/duo.webp'] : []),
      SITE_URL + '/jelly/flacon-en-doos.webp',
      SITE_URL + '/jelly/achterzijde.webp',
      SITE_URL + PRODUCT_IMAGE,
    ],
    category: 'Gezichtsserum',
    countryOfOrigin: 'LV',
    brand: { '@type': 'Brand', name: 'MAUYI' },
    url,
    offers: {
      '@type': 'Offer',
      url,
      price: duo ? JELLY_DUO : JELLY_PRICE,
      priceCurrency: 'EUR',
      availability: sales ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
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
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <JellyStore
        sales={sales}
        initial={duo ? 'duo' : 'single'}
        shared={searchParams.via === 'gedeeld-duo'}
      />
    </>
  )
}
