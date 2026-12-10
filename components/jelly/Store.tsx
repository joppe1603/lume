import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { JELLY_URL, JELLY_INCI, JELLY_PRICE, jellyGuides } from '@/lib/jelly'
import { EntrySource, InterestForm } from './Forms'
import ProductGallery from './ProductGallery'
import { SerumFit, SerumRoutine } from './ProductDecision'
import AvailabilityBar from './AvailabilityBar'
import './store.css'
import './decision.css'

export function Frame({ children }: { children: ReactNode }) {
  return <><Navbar/><div className="j-store">{children}</div><Footer/></>
}

function PaymentChoice({ sales }: { sales: boolean }) {
  return <form className="ma-pay-choice" action="/kassa/start" method="post"><EntrySource/>
    <fieldset><legend>Hoe wil je betalen?</legend>
      <label><input type="radio" name="plan" value="deposit" defaultChecked/><span><strong>€26 nu</strong><small>€26 na levering</small></span></label>
      <label><input type="radio" name="plan" value="full"/><span><strong>€52 ineens</strong><small>Volledige betaling</small></span></label>
    </fieldset>
    <button className="j-button">{sales ? 'Verder naar afrekenen' : 'Open de testcheckout'}</button>
  </form>
}

export function JellyStore({ sales }: { sales: boolean }) {
  return <Frame><main>
    <section className="j-hero">
      <ProductGallery/>
      <div className="j-intro"><p className="j-kicker">MAUYI · Gezichtsverzorging · 30 ml</p><h1>Jelly <i>Serum</i></h1>
        <p className="j-desc">Een lichte gel voor tussen je reiniger en je crème. Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden.</p>
        <nav className="ma-product-jumps" aria-label="Op deze productpagina"><a href="#past-het">Past dit serum bij mij?</a><a href="#formule">Formule en gebruik</a><a href="#levering">Bezorging</a></nav>
        <div className="j-price" id="verkrijgbaar"><strong>€{JELLY_PRICE}</strong><span>voor 30 ml · inclusief btw en bezorging in Nederland</span></div>
        {sales ? <PaymentChoice sales/> : <><InterestForm/><details className="ma-preview-buy" id="proefbestelling"><summary>Probeer de checkout met testgegevens</summary><p>Je kunt de betaalkeuzes bekijken en een testbestelling doorlopen. We schrijven niets af en versturen geen pakket.</p><PaymentChoice sales={false}/></details></>}
      </div>
    </section>
    <div className="j-facts"><span>30 ml <b>Glazen flacon</b></span><span>Textuur <b>Lichte gel</b></span><span>Herkomst <b>Letland</b></span></div>
    <SerumFit/>
    <SerumRoutine/>
    <section className="j-section j-formula" id="formule"><div><p className="j-kicker">De formule</p><h2>Wat zit er <i>in?</i></h2>
      <p>Glycerine en Sodium PCA helpen de huid vocht vast te houden. De formule combineert ze met twee vormen van hyaluronzuur en Lactobacillus Ferment Lysate.</p></div>
      <div className="j-details"><details open><summary>Gebruik in je routine</summary><p>Breng het serum aan op een schone huid. Gebruik daarna je gezichtscrème.</p><Link className="ma-story-link" href="/routine">Bekijk de dagelijkse routine</Link></details>
        <details><summary>Volledige ingrediëntenlijst</summary><p>{JELLY_INCI}.</p><p>Bevat alcohol en parfum. Controleer het etiket als je bepaalde ingrediënten vermijdt.</p><Link className="ma-story-link" href="/ingredients">Lees over de ingrediënten</Link></details>
        <details id="bezorging"><summary>Betaling en bezorging</summary><p>{sales ? 'Je kunt bestellen voor levering in Nederland.' : 'Je kunt je nu aanmelden voor het lanceringsbericht.'} De prijs is €52 inclusief bezorging. Bij de start kun je €26 vooraf en €26 na levering betalen, of vrijwillig het volledige bedrag ineens.</p><p>Na bijschrijving en vrijgave bij de leverancier duurt verwerking en bezorging doorgaans zes werkdagen. Je ontvangt de verzendgegevens van MAUYI.</p><Link className="ma-story-link" href="/retourbeleid">Bekijk de verzending en retourvoorwaarden</Link></details>
        <details><summary>Product en verpakking</summary><p>Het serum wordt geproduceerd in Letland. De glazen flacon bevat 30 ml. Op de productbeelden zie je het ontwerp van de flacon en het doosje.</p></details></div>
    </section>
    <section className="serum-delivery" id="levering"><div><h2>Wat krijg je <i>thuis?</i></h2><p>Eén glazen pipetflacon van 30 ml in een MAUYI-doosje. Je betaalt €52 inclusief bezorging in Nederland.</p>
      <dl><div><dt>Betalen bij de verkoopstart</dt><dd>Kies €26 vooraf en €26 na levering, of betaal €52 in één keer.</dd></div>
      <div><dt>Verwerking en verzending</dt><dd>Na bijschrijving geven we je bestelling vrij bij de producent in Letland. Vanaf vrijgave duurt verwerking en bezorging doorgaans zes werkdagen. Je ontvangt je verzendgegevens per e-mail.</dd></div></dl>
      <Link href="/retourbeleid">Lees alles over bezorging en retourneren</Link></div>
      <figure><Image src="/jelly/achterzijde.webp" alt="Achterkant van het MAUYI-doosje en de glazen pipetflacon" fill sizes="(max-width:760px) 100vw, 38vw"/></figure>
    </section>
    <JournalShelf/>
    <aside className="ma-return-product"><Link className="ma-cover-button" href="#verkrijgbaar">{sales ? "Bekijk de betaalkeuzes" : "Ontvang het lanceringsbericht"}</Link></aside>
    <AvailabilityBar sales={sales}/>
  </main></Frame>
}

export function JournalShelf(){
  return <section id="het-journal" className="j-section j-journal"><p className="j-kicker">MAUYI Journal</p><div className="ma-shelf-head"><h2>Huidverzorging <i>uitgelegd.</i></h2><Link className="ma-textlink" href="/journal">Naar het Journal</Link></div><div className="j-cards">{jellyGuides.map(g=><Link key={g.slug} href={'/journal/'+g.slug}><div><Image src={g.image} alt="" fill sizes="(max-width: 760px) 90vw, 44vw"/></div><h3>{g.name}</h3></Link>)}</div></section>
}

export function GuideCard({slug}:{slug:string}) {
  if (!jellyGuides.some(g=>g.slug===slug)) return null
  return <aside className="journal-serum">
    <Link href={JELLY_URL+'?via='+slug}>
      <div className="journal-serum-photo"><Image src="/jelly/flacon-en-doos.webp" alt="" fill sizes="(max-width: 760px) 28vw, 190px"/></div>
      <div><h2>Jelly Serum</h2><p>Een lichte gel met hyaluronzuur voor tussen je reiniger en je crème.</p>
        <p className="journal-serum-price">30 ml · €{JELLY_PRICE} inclusief bezorging in Nederland</p>
        <span>Bekijk het serum</span></div>
    </Link>
  </aside>
}
