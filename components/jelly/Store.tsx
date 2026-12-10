import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { JELLY_URL, JELLY_INCI, JELLY_PRICE, jellyGuides } from '@/lib/jelly'
import { EntrySource, InterestForm } from './Forms'
import './store.css'

export function Frame({ children }: { children: ReactNode }) {
  return <><Navbar/><div className="j-store">{children}</div><Footer/></>
}

function PaymentChoice({ sales }: { sales: boolean }) {
  return <form className="ma-pay-choice" action="/kassa/start" method="post"><EntrySource/>
    <fieldset><legend>Hoe wil je betalen?</legend>
      <label><input type="radio" name="plan" value="deposit" defaultChecked/><span><strong>€26 nu</strong><small>€26 na levering</small></span></label>
      <label><input type="radio" name="plan" value="full"/><span><strong>€52 ineens</strong><small>Volledige betaling</small></span></label>
    </fieldset>
    <button className="j-button">{sales ? 'Verder naar afrekenen' : 'Open de testcheckout'} <span aria-hidden="true">→</span></button>
  </form>
}

export function JellyStore({ sales }: { sales: boolean }) {
  return <Frame><main>
    <section className="j-hero">
      <div className="j-heroPhoto"><Image src="/jelly/flacon-en-doos.webp" alt="MAUYI Jelly Serum met pipetflacon en bedrukt doosje" fill sizes="(max-width:760px) 100vw, 55vw" priority/><small>Voorbeeld van de verpakking</small></div>
      <div className="j-intro"><p className="j-kicker">Gezichtsverzorging · 30 ml</p><h1>MAUYI<br/><i>Jelly Serum</i></h1>
        <p className="j-desc">Een lichte gel voor tussen je reiniger en je crème. Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden.</p>
        <nav className="ma-product-jumps" aria-label="Op deze productpagina"><a href="#formule">Formule en gebruik</a><Link href="/retourbeleid#bezorging">Verzending</Link></nav>
        <div className="j-price" id="verkrijgbaar"><strong>€{JELLY_PRICE}</strong><span>inclusief btw en bezorging in Nederland</span></div>
        {sales ? <PaymentChoice sales/> : <><InterestForm/><details className="ma-preview-buy" id="proefbestelling"><summary>Probeer de checkout met testgegevens</summary><p>Je kunt de betaalkeuzes bekijken en een testbestelling doorlopen. We schrijven niets af en versturen geen pakket.</p><PaymentChoice sales={false}/></details></>}
      </div>
    </section>
    <div className="j-facts"><span>30 ml <b>Glazen flacon</b></span><span>Textuur <b>Lichte gel</b></span><span>Herkomst <b>Letland</b></span></div>
    <section className="j-section j-formula" id="formule"><div><p className="j-kicker">De formule</p><h2>Wat zit er <i>in?</i></h2>
      <p>Glycerine en Sodium PCA helpen de huid vocht vast te houden. De formule combineert ze met twee vormen van hyaluronzuur en Lactobacillus Ferment Lysate.</p></div>
      <div className="j-details"><details open><summary>Gebruik in je routine</summary><p>Breng het serum aan op een schone huid. Gebruik daarna je gezichtscrème.</p><Link className="ma-story-link" href="/routine">Bekijk de dagelijkse routine →</Link></details>
        <details><summary>Volledige ingrediëntenlijst</summary><p>{JELLY_INCI}.</p><p>Bevat alcohol en parfum. Controleer het etiket als je bepaalde ingrediënten vermijdt.</p><Link className="ma-story-link" href="/ingredients">Lees over de ingrediënten →</Link></details>
        <details id="bezorging"><summary>Betaling en bezorging</summary><p>{sales ? 'Je kunt bestellen voor levering in Nederland.' : 'Je kunt je nu aanmelden voor het lanceringsbericht.'} De prijs is €52 inclusief bezorging. Bij de start kun je €26 vooraf en €26 na levering betalen, of vrijwillig het volledige bedrag ineens.</p><p>Na bijschrijving en vrijgave bij de leverancier duurt verwerking en bezorging doorgaans zes werkdagen. Je ontvangt de verzendgegevens van MAUYI.</p><Link className="ma-story-link" href="/retourbeleid">Bekijk de verzending en retourvoorwaarden →</Link></details>
        <details><summary>Product en verpakking</summary><p>Geproduceerd in Letland. EU-verantwoordelijke persoon volgens de leverancier: Nord Beauty SIA, Baložu iela 20A, Rīga, Letland. De afbeeldingen tonen het verpakkingsontwerp.</p></details></div>
    </section>
    <JournalShelf/>
    <aside className="ma-return-product"><Link className="ma-cover-button" href="#verkrijgbaar">{sales ? "Bekijk de betaalkeuzes" : "Ontvang het lanceringsbericht"} <span aria-hidden="true">↑</span></Link></aside>
  </main></Frame>
}

export function JournalShelf(){
  return <section className="j-section j-journal"><p className="j-kicker">MAUYI Journal</p><div className="ma-shelf-head"><h2>Gidsen voor je <i>routine.</i></h2><Link className="ma-textlink" href="/journal">Naar het Journal →</Link></div><div className="j-cards">{jellyGuides.map(g=><Link key={g.slug} href={'/journal/'+g.slug}><div><Image src={g.image} alt="" fill sizes="(max-width: 760px) 90vw, 44vw"/></div><h3>{g.name} <span aria-hidden="true">↗</span></h3></Link>)}</div></section>
}

export function GuideCard({slug}:{slug:string}) {
  if (!jellyGuides.some(g=>g.slug===slug)) return null
  return <aside className="my-12 border-y border-stone-300 py-6"><Link href={JELLY_URL+'?via='+slug} className="flex items-center gap-5">
    <Image src="/jelly/flacon-en-doos.webp" alt="" width={84} height={105} className="object-cover rounded-sm"/>
    <div><h2 className="text-xl font-medium">MAUYI Jelly Serum</h2><p className="text-sm text-stone-600">Gel met hyaluronzuur · 30 ml · €52 inclusief bezorging</p><span className="text-sm underline underline-offset-4">Bekijk het serum →</span></div>
  </Link></aside>
}
