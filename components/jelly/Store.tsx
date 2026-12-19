import { ProductFaq } from '@/components/collectie/ProductDetails'
import type { Offers } from '@/lib/offer-state'
import Link from 'next/link'
import { Frame } from './Frame'
import { SavedOnReturn } from './KeepChoice'
import { MoreCare, ProductPath } from '@/components/collectie/Collection'
export { Frame }
import {
  JELLY_INCI,
  type JellyPack,
  type JellyExtras,
} from '@/lib/jelly'
import { Plus } from '@/components/mauyi/icons'
import StickyBuy from '@/components/mauyi/StickyBuy'
import { OfferPaymentText, OfferProvider, ProductOffer, ProductReturn } from './Offer'
import ProductGallery, { ProductTargets } from './ProductGallery'
import { SerumRoutine } from './ProductDecision'
import './store.css'
import { shippingText } from '@/lib/merchant'

export function JellyStore({
  sales,
  offers,
  initial,
  extras,
  shared,
  reminders = false,
}: {
  sales: boolean
  offers: Offers
  initial: JellyPack
  extras: JellyExtras
  shared: boolean
  reminders?: boolean
}) {
  return (
    <OfferProvider offers={offers} initial={initial} extras={extras}>
      <Frame>
        <main>
          <ProductPath item="jelly-serum" />
          <section
            className="product-view"
            aria-labelledby="product-name"
            data-sticky-start
            data-track-product-impression="true"
            data-product-slug="jelly-serum"
            data-product-name="Jelly Serum"
            data-product-list="product"
          >
            <ProductGallery />
            <ProductTargets />
            <div id="verkrijgbaar" className="product-info">
              <ProductOffer sales={sales} shared={shared} reminders={reminders} />
              <a className="text-link" href="#productvragen">Veelgestelde vragen</a>
              <div className="accordions product-details">
                <details id="formule">
                  <summary>
                    Ingrediënten en geur
                    <Plus size={19} />
                  </summary>
                  <p>Bevat alcohol, parfum en patchoeli-olie.</p>
                  <p>{JELLY_INCI}.</p>
                  <Link href="/ingredients#inci">Lees de uitleg per ingrediënt</Link>
                </details>
                <details>
                  <summary>
                    Gebruik en verpakking
                    <Plus size={19} />
                  </summary>
                  <p>
                    Breng na het reinigen een dun laagje aan en gebruik daarna je crème. De glazen flacon van
                    30 ml heeft een pipet en zit in een kartonnen doosje.
                  </p>
                  <p>
                    Het serum wordt in Letland gemaakt. Voor- en achterkant tonen het verpakkingsontwerp van
                    de producent. De sfeerbeelden van de sets, de gel en het aanbrengen zijn met AI gemaakt.
                  </p>
                  <p>
                    Verantwoordelijke voor het product in de EU is Nord Beauty SIA, Baložu iela 20A, Rīga,
                    Letland. Contact voor productveiligheid via{' '}
                    <a href="mailto:support@selfnamed.com">support@selfnamed.com</a>.
                  </p>
                  <a href="#zo-gebruik-je-het">Bekijk de routine</a>
                </details>
                <details id="levering">
                  <summary>
                    Betaling, bezorging en retour
                    <Plus size={19} />
                  </summary>
                  <OfferPaymentText sales={sales} />
                  <p>{shippingText} Je hebt 14 dagen bedenktijd na ontvangst.</p>
                  <Link href="/retourbeleid">Bekijk de verzend- en retourvoorwaarden</Link>
                </details>
              </div>
            </div>
          </section>
          <SerumRoutine />
          <ProductFaq slug="jelly-serum" back="verkrijgbaar" />
          <MoreCare item="jelly-serum" />
          <ProductReturn sales={sales} />
          <SavedOnReturn />
        </main>
        <StickyBuy sales={sales} via="product" href="#verkrijgbaar" />
      </Frame>
    </OfferProvider>
  )
}
