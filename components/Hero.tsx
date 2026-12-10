import Image from 'next/image'
import Link from 'next/link'
import { ShopButton, TrustRow } from '@/components/mauyi/Sections'

export default function Hero({ sales }: { sales: boolean }) {
  return <section className="mx-hero" aria-labelledby="home-title">
    <div className="mx-hero-media">
      <Image src="/jelly/campagne.webp" alt="De MAUYI-pipetflacon op natte steen in het avondlicht" fill sizes="100vw" priority quality={88}/>
    </div>
    <div className="mx-hero-copy">
      <p className="mx-badge"><span className="mx-pulse" aria-hidden/>{sales ? 'Nu verkrijgbaar' : 'Binnenkort verkrijgbaar'} · Jelly Serum 30 ml</p>
      <h1 id="home-title">Hydratatie,<br/><em>druppel voor druppel.</em></h1>
      <p className="mx-hero-intro">Een lichte gel met twee vormen hyaluronzuur en glycerine. Voor het moment tussen je reiniger en je crème.</p>
      <div className="mx-row">
        <ShopButton sales={sales} via="homepage" tone="light"/>
        <Link className="mx-link mx-link-light" href="/serumtest?via=homepage">Past het bij mij? Doe de test</Link>
      </div>
      <TrustRow tone="light"/>
    </div>
    <a className="mx-scroll" href="#het-serum" aria-label="Scroll naar het serum"><span/></a>
  </section>
}
