import Image from 'next/image'
import Link from 'next/link'
import { JELLY_URL } from '@/lib/jelly'

export default function Hero() {
  return <>
    <section className="campaign-cover" aria-labelledby="home-title">
      <div className="campaign-cover-media">
        <Image src="/jelly/campagne.webp" alt="Campagnebeeld van de MAUYI-pipetflacon op natte steen in het avondlicht" fill sizes="100vw" priority quality={88}/>
      </div>
      <div className="campaign-cover-copy">
        <p className="campaign-label">MAUYI Jelly Serum <span>·</span> 30 ml</p>
        <h1 id="home-title">Hydratatie,<br/><em>druppel voor druppel.</em></h1>
        <p className="campaign-intro">Een lichte gel met hyaluronzuur en glycerine. Voor het moment tussen je reiniger en je crème.</p>
        <div className="campaign-actions">
          <Link className="campaign-primary" href={JELLY_URL + '?via=homepage'}>Ontdek het serum <span aria-hidden="true">→</span></Link>
          <a className="campaign-secondary" href="#de-routine">Zo gebruik je het <span aria-hidden="true">↓</span></a>
        </div>
        <p className="campaign-price">€52 · inclusief bezorging in Nederland</p>
      </div>
    </section>
    <nav className="campaign-index" aria-label="Ontdek de verzorging">
      <a href="#de-formule">De formule <span aria-hidden="true">↓</span></a>
      <a href="#de-routine">De routine <span aria-hidden="true">↓</span></a>
      <a href="#het-journal">Het Journal <span aria-hidden="true">↓</span></a>
    </nav>
  </>
}
