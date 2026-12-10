import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { JELLY_URL, JELLY_INCI, JELLY_PRICE, jellyGuides } from '@/lib/jelly'
import { jellySalesOpen } from '@/lib/jelly-service'
import { InterestForm } from './Forms'
import './store.css'

export function Frame({ children }: { children: ReactNode }) {
  return <div className="j-store">
    <header className="j-header"><Link href="/" className="j-brand" aria-label="MAUYI, home"><span aria-hidden="true">◯</span> MAUYI</Link>
      <nav aria-label="Hoofdnavigatie"><Link href={JELLY_URL}>Het serum</Link><Link href="/journal">Journal</Link></nav></header>
    {children}
    <footer className="j-footer"><Link className="j-brand" href="/">MAUYI</Link><nav aria-label="Service"><Link href="/privacy">Privacy</Link><Link href="/retourbeleid">Retour</Link><Link href="/voorwaarden">Voorwaarden</Link><a href="mailto:hallo@mauyi.nl">Contact</a></nav></footer>
  </div>
}

export async function JellyStore({ home = false }: { home?: boolean }) {
  const sales = await jellySalesOpen()
  return <Frame><main>
    <section className={'j-hero ' + (home ? 'j-home' : '')}>
      <div className="j-heroPhoto"><Image src={home ? '/jelly/hero.webp' : '/jelly/product.webp'} alt="Ontwerp van de glazen MAUYI Jelly Serum-flacon" fill sizes="(max-width: 760px) 100vw, 56vw" priority /><small>Verpakkingsvisualisatie</small></div>
      <div className="j-intro"><p className="j-kicker">Gezichtsverzorging · 30 ml</p><h1>{home ? <>Hydratatie in<br/>een lichte <i>gel.</i></> : <>MAUYI<br/><i>Jelly Serum</i></>}</h1>
        {home && <h2 className="j-name">MAUYI Jelly Serum</h2>}
        <p className="j-desc">Een licht gelserum met prebiotica, hyaluronzuur en Sodium PCA voor je dagelijkse huidverzorging.</p>
        <div className="j-price"><strong>€{JELLY_PRICE}</strong><span>inclusief btw en bezorging in Nederland</span></div>
        {home ? <Link className="j-button" href={JELLY_URL}>Ontdek het Jelly Serum <span aria-hidden="true">↗</span></Link> : sales ? <Link className="j-button" href="/jelly/bestellen">Bestellen <span aria-hidden="true">→</span></Link> : <InterestForm/>}
      </div>
    </section>
    <div className="j-facts"><span>30 ml <b>Glazen flacon</b></span><span>Textuur <b>Lichte gel</b></span><span>Herkomst <b>Letland</b></span></div>
    <section className="j-section j-formula" id="formule"><div><p className="j-kicker">De formule</p><h2>Wat zit er <i>in?</i></h2>
      <p>Glycerine en Sodium PCA helpen de huid vocht vast te houden. De formule combineert ze met twee vormen van hyaluronzuur en Lactobacillus Ferment Lysate.</p></div>
      <div className="j-details"><details open><summary>Gebruik in je routine</summary><p>Breng het serum aan op een schone huid. Gebruik daarna je gezichtscrème.</p></details>
        <details><summary>Volledige ingrediëntenlijst</summary><p>{JELLY_INCI}.</p><p>Bevat alcohol en parfum. Controleer het etiket als je bepaalde ingrediënten vermijdt.</p></details>
        <details><summary>Betaling en bezorging</summary><p>{sales ? 'Je kunt bestellen voor levering in Nederland.' : 'Het serum is in voorbereiding. Je kunt je vrijblijvend aanmelden voor een bericht zodra de verkoop opent.'} De prijs is €52 inclusief bezorging. Bij de start kun je €26 vooraf en €26 na levering betalen, of vrijwillig het volledige bedrag ineens.</p><p>Na bijschrijving en vrijgave bij de leverancier duurt verwerking en bezorging doorgaans zes werkdagen. Je ontvangt de verzendgegevens van MAUYI.</p></details>
        <details><summary>Product en verpakking</summary><p>Geproduceerd in Letland. EU-verantwoordelijke persoon volgens de leverancier: Nord Beauty SIA, Baložu iela 20A, Rīga, Letland. De afbeeldingen tonen het verpakkingsontwerp.</p></details></div>
    </section>
    <section className="j-section j-journal"><p className="j-kicker">MAUYI Journal</p><h2>In je <i>routine.</i></h2><div className="j-cards">{jellyGuides.slice(0,2).map(g=><Link key={g.slug} href={'/journal/'+g.slug}><div><Image src={g.image} alt="" fill sizes="(max-width: 760px) 90vw, 44vw"/></div><h3>{g.name} <span>↗</span></h3></Link>)}</div></section>
  </main></Frame>
}

export function GuideCard({slug}:{slug:string}) {
  if (!jellyGuides.some(g=>g.slug===slug)) return null
  return <aside className="my-12 border-y border-stone-300 py-6"><Link href={JELLY_URL+'?via='+slug} className="flex items-center gap-5">
    <Image src="/jelly/product.webp" alt="" width={84} height={105} className="object-cover rounded-sm"/>
    <div><h2 className="text-xl font-medium">MAUYI Jelly Serum</h2><p className="text-sm text-stone-600">Gel met hyaluronzuur · 30 ml · €52 inclusief bezorging</p><span className="text-sm underline underline-offset-4">Bekijk het serum →</span></div>
  </Link></aside>
}
