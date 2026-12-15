import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { JELLY_URL, JELLY_INCI, JELLY_PRICE, JELLY_HALF, JELLY_PRICE_PER_ML, jellyGuides } from '@/lib/jelly'
import { Faq } from '@/components/mauyi/Sections'
import { Plus } from '@/components/mauyi/icons'
import StickyBuy from '@/components/mauyi/StickyBuy'
import { EntrySource, InterestForm } from './Forms'
import ProductGallery, { ProductTargets } from './ProductGallery'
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

function PaymentChoice({ sales }: { sales: boolean }) {
  return (
    <form className="payment-choice" action="/kassa/start" method="post">
      <EntrySource />
      <fieldset>
        <legend>Hoe wil je betalen?</legend>
        <label>
          <input type="radio" name="plan" value="deposit" defaultChecked />
          <span>
            €{JELLY_HALF} bij je bestelling <small>De overige €{JELLY_HALF} betaal je na levering.</small>
          </span>
        </label>
        <label>
          <input type="radio" name="plan" value="full" />
          <span>
            €{JELLY_PRICE} in één keer <small>Je betaalt direct het hele bedrag.</small>
          </span>
        </label>
      </fieldset>
      <button className="action" type="submit">
        {sales ? 'Verder naar afrekenen' : 'Open de testcheckout'}
      </button>
    </form>
  )
}

export function JellyStore({ sales }: { sales: boolean }) {
  return (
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
            <div className="product-heading">
              <h1 id="product-name">Jelly Serum</h1>
              <strong>€{JELLY_PRICE}</strong>
            </div>
            <p className="product-unit">30 ml &nbsp; / &nbsp; €{JELLY_PRICE_PER_ML} per ml</p>
            <p className="product-summary">
              Een lichte gel voor onder je crème. Twee vormen van hyaluronzuur, glycerine en Sodium PCA helpen
              je huid vocht vast te houden.
            </p>
            <p className="product-delivery">Inclusief btw en bezorging in Nederland</p>
            <div className="product-purchase" data-buy-panel>
              {sales ? (
                <PaymentChoice sales />
              ) : (
                <>
                  <h2>Binnenkort verkrijgbaar</h2>
                  <InterestForm intro="Je krijgt één e-mail zodra je het serum kunt bestellen." />
                  <details className="ma-preview-buy" id="proefbestelling">
                    <summary>
                      Probeer de checkout met testgegevens
                      <Plus />
                    </summary>
                    <p>Deze proef gebruikt testgegevens. Er wordt niets afgeschreven of verzonden.</p>
                    <PaymentChoice sales={false} />
                  </details>
                </>
              )}
            </div>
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
                  Breng na het reinigen een dun laagje aan en gebruik daarna je crème. De glazen flacon van 30
                  ml heeft een pipet en zit in een kartonnen doosje.
                </p>
                <p>
                  Het serum wordt in Letland gemaakt. Voor- en achterkant tonen het verpakkingsontwerp van de
                  producent. De beelden van de gel, de hand en het aanbrengen zijn met AI gemaakt.
                </p>
                <a href="#zo-gebruik-je-het">Bekijk de routine</a>
              </details>
              <details id="levering">
                <summary>
                  Betaling, bezorging en retour
                  <Plus size={19} />
                </summary>
                <p id="bezorging">
                  {sales ? 'Je kunt' : 'Zodra de verkoop begint kun je'} €{JELLY_HALF} bij de bestelling en €
                  {JELLY_HALF} na levering betalen, of €{JELLY_PRICE} in één keer.
                </p>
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
        <Faq sales={sales} id="productvragen" />
        <JournalShelf />
        <aside className="product-return" data-hide-sticky>
          <div>
            <h2>Jelly Serum</h2>
            <p>€{JELLY_PRICE} voor 30 ml, inclusief bezorging in Nederland</p>
          </div>
          <a className="action" href="#verkrijgbaar">
            {sales ? 'Kies je betaling' : 'Mail me bij de lancering'}
          </a>
        </aside>
      </main>
      <StickyBuy sales={sales} via="product" href="#verkrijgbaar" />
    </Frame>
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
