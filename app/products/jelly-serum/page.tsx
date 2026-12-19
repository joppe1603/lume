import { JellyStore } from '@/components/jelly/Store'
import { JELLY_PRICE, JELLY_URL, jellyOffer, readSelection, selectionPath, PRODUCTS } from '@/lib/jelly'
import { canOrder } from '@/lib/offer-state'
import { jellyStatus } from '@/lib/jelly-service'
import { liveCatalog } from '@/lib/live-catalog'
import { pageMetadata, PRODUCT_IMAGE, SITE_URL } from '@/lib/site-metadata'

type Props = { searchParams: { set?: string | string[]; extra?: string | string[]; via?: string | string[] } }

export function generateMetadata({ searchParams }: Props) {
  const { pack, extras } = readSelection(searchParams.set, searchParams.extra)
  const offer = jellyOffer(pack, extras)
  if (extras !== 'none' || pack === 'trio') {
    const title =
      extras === 'none' ? 'Jelly Serum voor drie · 3 × 30 ml · €99' : offer.contents + ' · €' + offer.total
    const text =
      extras === 'none'
        ? 'Ieder een flacon voor €33. Samen drie serums voor €99 met bezorging op één Nederlands adres.'
        : 'Bekijk de inhoud en volgorde van je set. ' +
          offer.contents +
          ' voor €' +
          offer.total +
          ' inclusief bezorging in Nederland.'
    const meta = pageMetadata(JELLY_URL, title, text, offer.image)
    return { ...meta, openGraph: { ...meta.openGraph, url: SITE_URL + selectionPath(pack, extras) } }
  }
  if (pack === 'duo') {
    const meta = pageMetadata(
      JELLY_URL,
      'Jelly Serum voor twee · 2 × 30 ml · €70',
      'Ieder een flacon voor €35. Twee apart verpakte Jelly Serums, samen €70 inclusief bezorging op één Nederlands adres.',
      '/jelly/duo.webp',
    )
    return { ...meta, openGraph: { ...meta.openGraph, url: SITE_URL + JELLY_URL + '?set=duo' } }
  }
  return pageMetadata(
    JELLY_URL,
    'Jelly Serum met hyaluronzuur · 30 ml · €39 incl. bezorging',
    'Een lichte gel met hyaluronzuur en glycerine. Bekijk het etiket, lees hoe je het serum gebruikt en check de beschikbaarheid. €39 voor 30 ml inclusief bezorging.',
  )
}
export default async function Product({ searchParams }: Props) {
  const { pack, extras } = readSelection(searchParams.set, searchParams.extra)
  const offer = jellyOffer(pack, extras)
  const [{ sales, reminders, offers }, catalog] = await Promise.all([jellyStatus(), liveCatalog()])
  const available = sales && canOrder(offers, pack, extras) && catalog.ok &&
    catalog.prices['bioactive-prebiotics-jelly-serum'] === JELLY_PRICE &&
    Number.isFinite(offer.total) && offer.total > 0
  const url = SITE_URL + selectionPath(pack, extras)
  const mixed = extras !== 'none'
  const sku = !mixed
    ? { single: 'MAU-JELLY-30', duo: 'MAU-JELLY-30-DUO', trio: 'MAU-JELLY-30-TRIO' }[pack]
    : pack === 'single' && extras === 'both' ? 'MAU-JELLY-ROUTINE' : undefined
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': url + '#product',
    name: mixed
      ? 'MAUYI · ' + offer.contents
      : 'MAUYI Jelly Serum' + (pack === 'single' ? '' : ' · ' + offer.volume),
    description: mixed
      ? 'Set met ' + offer.contents + ' op één Nederlands adres.'
      : 'Licht gelserum met hyaluronzuur, glycerine en Sodium PCA in een glazen flacon. ' +
        offer.volume +
        '.',
    sku,
    size: [offer.volume, ...offer.selected.map((id) => PRODUCTS[id].ml + ' ml')].join(' + '),
    image: Array.from(
      new Set([
        SITE_URL + offer.image,
        ...offer.selected.map((id) => SITE_URL + PRODUCTS[id].image),
        SITE_URL + '/jelly/flacon-en-doos.webp',
        SITE_URL + '/jelly/achterzijde.webp',
        SITE_URL + PRODUCT_IMAGE,
      ]),
    ),
    category: mixed ? 'Gezichtsverzorging' : 'Gezichtsserum',
    countryOfOrigin: 'LV',
    brand: { '@type': 'Brand', name: 'MAUYI' },
    url,
    offers: {
      '@type': 'Offer',
      url,
      price: offer.total,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'Clamz', url: SITE_URL + '/voorwaarden' },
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
      {available && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, '\\u003c') }} />}
      <JellyStore
        sales={sales}
        offers={offers}
        reminders={reminders}
        initial={pack}
        extras={extras}
        shared={typeof searchParams.via === 'string' && searchParams.via.startsWith('gedeeld-')}
      />
    </>
  )
}
