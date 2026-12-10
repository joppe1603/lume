import Image from 'next/image'
import Link from 'next/link'
import { ShopButton, TrustRow } from '@/components/mauyi/Sections'
import { InterestForm } from '@/components/jelly/Forms'
import { JELLY_PRICE } from '@/lib/jelly'

export default function Hero({ sales }: { sales: boolean }) {
  return <section className="mx-lux" aria-labelledby="home-title" data-hide-sticky>
    <div className="mx-lux-copy">
      <p className="mx-lux-badge"><span className="mx-pulse" aria-hidden/>{sales ? 'Nu verkrijgbaar' : 'Lancering binnenkort'}</p>
      <h1 id="home-title"><span className="mx-lux-sub">Jelly Serum met hyaluronzuur</span>Hydratatie,<br/><em>druppel voor druppel.</em></h1>
      <p className="mx-lux-intro">Een heldere gel met twee vormen hyaluronzuur, glycerine en fermentlysaat. Eén stap tussen reiniger en crème.</p>
      {sales
        ? <div className="mx-row"><ShopButton sales via="homepage"/></div>
        : <div className="mx-signup mx-signup-light mx-lux-form"><InterestForm source="home-hero" id="hero-email" intro="Zet je op de lijst. Je krijgt één e-mail op de dag dat het Jelly Serum te bestellen is."/></div>}
      <Link className="mx-link" href="/serumtest?via=homepage">Twijfel je? Doe de serumtest in 30 seconden</Link>
      <TrustRow/>
    </div>
    <div className="mx-lux-media">
      <Image src="/jelly/hero.webp" alt="De MAUYI Jelly Serum pipetflacon naast het doosje op travertin in zacht zonlicht" fill sizes="(max-width: 900px) 100vw, 55vw" priority quality={90}/>
      <div className="mx-lux-tag" aria-hidden="true"><span>Jelly Serum</span><strong>30 ml · €{JELLY_PRICE}</strong><small>inclusief bezorging</small></div>
    </div>
  </section>
}
