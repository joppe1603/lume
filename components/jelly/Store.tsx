import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import {
  JELLY_URL,
  JELLY_INCI,
  JELLY_PRICE,
  type JellyPack,
  type JellyExtras,
  jellyGuides,
} from '@/lib/jelly'
import { Faq } from '@/components/mauyi/Sections'
import { Plus } from '@/components/mauyi/icons'
import StickyBuy from '@/components/mauyi/StickyBuy'
import { OfferPaymentText, OfferProvider, ProductOffer, ProductReturn } from './Offer'
import ProductGallery, { ProductTargets } from './ProductGallery'
import { ProductSteps } from '@/components/mauyi/Collection'
import { SerumRoutine } from './ProductDecision'
import './store.css'

export function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

export function JellyStore({
  sales,
  initial,
  extras,
  shared,
  reminders = false,
}: {
  sales: boolean
  initial: JellyPack
  extras: JellyExtras
  shared: boolean
  reminders?: boolean
}) {
  return (
    <OfferProvider initial={initial} extras={extras}>
      <Frame>
        <main>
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
              <div className="accordions product-details">
                <details id="formule">
                  <summary>
                    Ingrediënten en geur
                    <Plus size={19} />
                  </summary>
                  <p>
                    De gel bevat alcohol, parfum en patchoeli-olie. Geurstoffen liever vermijden? Kies dan een
                    parfumvrij serum.
                  </p>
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
                  <a href="#zo-gebruik-je-het">Bekijk de routine</a>
                </details>
                <details id="levering">
                  <summary>
                    Betaling, bezorging en retour
                    <Plus size={19} />
                  </summary>
                  <OfferPaymentText sales={sales} />
                  <p>
                    Na ontvangst van je betaling en vrijgave bij de producent duurt de bezorging doorgaans zes
                    werkdagen. Na ontvangst heb je 14 dagen bedenktijd.
                  </p>
                  <Link href="/retourbeleid">Bekijk de verzend- en retourvoorwaarden</Link>
                </details>
              </div>
            </div>
          </section>
          <section className="product-fit" id="past-het">
            <figure>
              <Image
                src="/jelly/gel.webp"
                alt="De doorschijnende gel in een dunne laag"
                fill
                sizes="(max-width: 760px) 100vw, 40vw"
              />
            </figure>
            <div>
              <h2 className="heading">Hoe voelt de gel?</h2>
              <p className="lead">
                De gel is iets dikker dan water. Hij blijft even op je vingertop liggen en laat zich dun
                verdelen over je wangen en voorhoofd.
              </p>
              <p>
                Houd je van een lichte laag onder je crème? Dan past de textuur bij je. Controleer ook de
                geurstoffen op het etiket, vooral als je meestal parfumvrije verzorging gebruikt.
              </p>
              <Link className="action action-outline" href="/serumtest?via=product">
                Doe de serumtest
              </Link>
            </div>
          </section>
          <SerumRoutine />
          <ProductSteps active="serum" />
          <Faq sales={sales} id="productvragen" />
          <JournalShelf />
          <ProductReturn sales={sales} />
        </main>
        <StickyBuy sales={sales} via="product" href="#verkrijgbaar" />
      </Frame>
    </OfferProvider>
  )
}

export function JournalShelf() {
  return (
    <section id="het-journal" className="journal-shelf" aria-labelledby="shelf-heading">
      <div className="shelf-header">
        <h2 className="heading" id="shelf-heading">
          Uit het Journal
        </h2>
        <Link className="text-link" href="/journal">
          Alle artikelen
        </Link>
      </div>
      <div className="shelf-items">
        {jellyGuides.map((guide) => (
          <Link key={guide.slug} href={'/journal/' + guide.slug}>
            <figure>
              <Image src={guide.image} alt="" fill sizes="(max-width: 640px) 34vw, 30vw" />
            </figure>
            <div>
              <small>{guide.topic}</small>
              <h3>{guide.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function GuideCard({ slug }: { slug: string }) {
  return (
    <aside className="journal-serum">
      <Link href={JELLY_URL + '?via=' + slug}>
        <Image
          src="/jelly/in-de-hand.webp"
          alt=""
          width={195}
          height={195}
          sizes="(max-width: 640px) 28vw, 195px"
        />
        <div>
          <h2>Jelly Serum</h2>
          <p>Hydraterende gel met hyaluronzuur en glycerine.</p>
          <p>€{JELLY_PRICE} voor 30 ml, inclusief bezorging in Nederland</p>
          <span className="text-link">Bekijk het serum</span>
        </div>
      </Link>
    </aside>
  )
}
