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
    <Link href="/ingredients" className="campaign-ink-link">Lees de volledige ingrediëntenlijst <span aria-hidden="true">↗</span></Link>
  </section>
}

export function HomeRoutine() {
  return <section id="de-routine" className="campaign-ritual">
    <figure><Image src="/jelly/ritueel.webp" alt="Een vrouw brengt haar verzorging met haar vingertoppen aan op haar wang" fill sizes="(max-width: 720px) 100vw, 52vw"/></figure>
    <div className="campaign-ritual-copy">
      <p className="campaign-label">De dagelijkse routine</p>
      <h2>Na je reiniger.<br/><em>Vóór je crème.</em></h2>
      <p>Verdeel de gel zachtjes over je schone gezicht. Breng daarna je vertrouwde gezichtscrème aan. Gebruik je het serum in de ochtend, sluit dan af met zonbescherming.</p>
      <Link href="/routine" className="campaign-primary">Bekijk de routine <span aria-hidden="true">→</span></Link>
      <Link href={JELLY_URL+'?via=homepage'} className="campaign-ink-link">Bekijk de flacon en het etiket <span aria-hidden="true">↗</span></Link>
    </div>
  </section>
}
