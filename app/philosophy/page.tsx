import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'

export const metadata = pageMetadata(
  '/philosophy',
  'Hoe we producten kiezen bij MAUYI',
  'De plek in je routine, de textuur op je huid en de ingrediënten op het etiket. Dit zijn de vragen waarmee we bij MAUYI een product kiezen.',
  '/jelly/ritueel.webp',
)

export default function Page() {
  return (
    <Editorial
      title="Wat gebruik je morgen weer?"
      intro="Wanneer de wekker te laat gaat of je na een lange avond je make-up eraf haalt, merk je welke producten je graag gebruikt. Daar begint onze keuze."
      image="/jelly/ritueel.webp"
      alt="Een vrouw brengt haar gezichtsverzorging aan"
      product="philosophy"
      next={{ href: '/ingredients', label: 'Bekijk de ingrediënten' }}
    >
      <section>
        <h2>Waar past het tussen?</h2>
        <p>
          Je kunt het Jelly Serum gebruiken met de reiniger en de crème die je al hebt. Heb je al een
          hydraterend serum dat prettig aanvoelt, dan kun je die plek gewoon bezet laten.
        </p>
        <Link className="text-link" href="/routine">
          Bekijk een ochtend en avond met de gel
        </Link>
      </section>
      <section>
        <h2>Hoe voelt het aan?</h2>
        <p>
          Een pipet geeft je controle over de hoeveelheid die je aanbrengt. Met de gel kun je eerst je wangen
          doen en daarna pas bepalen of je voor je voorhoofd nog wat nodig hebt.
        </p>
        <Link className="text-link" href="/science">
          Meer over de textuur
        </Link>
      </section>
      <section>
        <h2>Wat staat er op het etiket?</h2>
        <p>
          Een geur kan een reden zijn om telkens dezelfde flacon te pakken. Of om hem te laten staan. Het
          Jelly Serum bevat parfum, patchoeli-olie en alcohol. Daarom kun je bij ons de hele lijst lezen
          voordat je kiest.
        </p>
        <Link className="text-link" href="/serumtest?via=philosophy">
          Past de gel bij je voorkeuren?
        </Link>
      </section>
    </Editorial>
  )
}
