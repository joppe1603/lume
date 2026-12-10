import Image from 'next/image'
import Link from 'next/link'
import { JELLY_URL } from '@/lib/jelly'

export default function HeroProductSpotlight() {
  return <section id="de-formule" className="campaign-formula">
    <header className="campaign-section-title">
      <p className="campaign-label">De formule</p>
      <h2>Wat maakt de gel <em>een jelly?</em></h2>
      <p>Algin en cellulosegom geven het serum zijn geltextuur. In die lichte basis zitten drie ingrediënten die je op het etiket terugvindt.</p>
    </header>
    <dl className="campaign-inci">
      <div><dt>Hyaluronzuur</dt><dd>Sodium Hyaluronate en Hydrolyzed Hyaluronic Acid helpen de huid vocht vast te houden.</dd></div>
      <div><dt>Glycerine en Sodium PCA</dt><dd>Twee vochtbinders die je ook afzonderlijk op de ingrediëntenlijst ziet staan.</dd></div>
      <div><dt>Fermentlysaat</dt><dd>Op het doosje herken je dit ingrediënt aan de naam Lactobacillus Ferment Lysate.</dd></div>
    </dl>
    <Link href="/ingredients" className="campaign-ink-link">Lees de volledige ingrediëntenlijst</Link>
  </section>
}

export function HomeRoutine() {
  return <section id="de-routine" className="campaign-ritual">
    <figure><Image src="/jelly/ritueel.webp" alt="Een vrouw brengt haar verzorging met haar vingertoppen aan op haar wang" fill sizes="(max-width: 720px) 100vw, 52vw"/></figure>
    <div className="campaign-ritual-copy">
      <p className="campaign-label">De dagelijkse routine</p>
      <h2>Na je reiniger.<br/><em>Vóór je crème.</em></h2>
      <p>Verdeel de gel zachtjes over je schone gezicht. Breng daarna je vertrouwde gezichtscrème aan. Gebruik je het serum in de ochtend, sluit dan af met zonbescherming.</p>
      <Link href="/routine" className="campaign-primary">Bekijk de routine</Link>
      <Link href={JELLY_URL+'?via=homepage'} className="campaign-ink-link">Bekijk de flacon en het etiket</Link>
    </div>
  </section>
}

export function HomeSerumChoice() {
  return <section className="home-serum-choice" aria-labelledby="home-choice-title">
    <div><h2 id="home-choice-title">Eerst weten of het <i>bij je past?</i></h2>
      <p>Het Jelly Serum is een lichte gel met hyaluronzuur en glycerine. Gebruik je liever geurvrije verzorging? Op het etiket staan ook alcohol, parfum en patchoeli-olie.</p>
      <Link href="/alternatives" className="campaign-ink-link">Zo vergelijk je twee serums</Link></div>
    <div className="home-choice-product">
      <Image src="/jelly/flacon-en-doos.webp" alt="Het MAUYI Jelly Serum met doosje" width={140} height={180} sizes="110px"/>
      <div><h3>Jelly Serum</h3><p>30 ml · €52 inclusief bezorging in Nederland</p>
        <Link className="campaign-primary" href={JELLY_URL+'?via=homepage#verkrijgbaar'}>Bekijk prijs en beschikbaarheid</Link></div>
    </div>
  </section>
}
