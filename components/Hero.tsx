import Image from 'next/image'
import Link from 'next/link'
import { JELLY_URL } from '@/lib/jelly'

export default function Hero() {
  return <section className="ma-cover" aria-labelledby="home-title">
    <div className="ma-cover-copy">
      <p className="section-label">Gezichtsserum · 30 ml</p>
      <h1 id="home-title">Jelly Serum voor <em>dagelijkse hydratatie.</em></h1>
      <p>Een lichte gel met hyaluronzuur en glycerine, voor na het reinigen en vóór je crème.</p>
      <div className="ma-cover-links">
        <Link className="ma-cover-button" href={JELLY_URL + '?via=homepage'}>Ontdek het serum <span aria-hidden="true">→</span></Link>
        <Link className="ma-cover-link" href="/routine">Bekijk de routine</Link>
      </div>
      <p className="ma-cover-price">€52 inclusief bezorging in Nederland</p>
    </div>
    <figure className="ma-cover-photo">
      <Image src="/jelly/flacon-en-doos.webp" alt="Glazen pipetflacon van het Jelly Serum naast het witte MAUYI-doosje" fill sizes="(max-width: 700px) 100vw, 52vw" priority />
      <figcaption>Voorbeeld van de verpakking</figcaption>
    </figure>
  </section>
}
