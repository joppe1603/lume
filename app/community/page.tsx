import { brandPage } from '@/lib/brand-identity'
import Link from 'next/link'
import { Seller } from '@/components/jelly/Merchant'
import { returnNotice } from '@/lib/merchant'
import Editorial from '@/components/jelly/Editorial'
import { pageMetadata } from '@/lib/site-metadata'

const description =
  'Vraag MAUYI naar een product, uitvoering of bestelling. Bekijk onze contactgegevens en krijg hulp bij bezorging of retourneren.'
export const metadata = pageMetadata('/community', 'Contact met MAUYI', description, '/merk/kust.webp')

export default function ContactPage() {
  return (
    <Editorial
      title="Hoe kunnen we je helpen?"
      intro="Stel je vraag aan MAUYI via hallo@mauyi.nl. Gaat het om een bestelling? Stuur je bestelnummer mee, dan kunnen we meteen met je meekijken."
      actions={
        <a className="action" href="mailto:hallo@mauyi.nl">
          Mail MAUYI
        </a>
      }
      next={{ href: '/faq', label: 'Bekijk alle veelgestelde vragen' }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandPage('ContactPage', '/community', 'Contact met MAUYI')) }} />
      <section>
        <h2>Hulp bij je keuze</h2>
        <p>
          Twijfel je over een tint, geur of formaat? Stuur ons de naam van het product en de uitvoering.
          De link naar de productpagina mag ook.
        </p>
        <nav className="story-nav" aria-label="Hulp bij je keuze">
          <Link href="/shop">Collectie</Link>
          <Link href="/keuzehulp">Keuzehulp</Link>
          <Link href="/faq">Veelgestelde vragen</Link>
        </nav>
      </section>
      <section>
        <h2>Over een bestelling</h2>
        <p>
          Is een pakket beschadigd aangekomen, heb je een verkeerd product ontvangen of wil je je bestelling
          terugsturen? Mail ons wat er aan de hand is. Een foto kan helpen bij een beschadiging.
        </p>
        <nav className="story-nav" aria-label="Bestellingen">
          <Link href="/retourbeleid">Verzending en retour</Link>
          <a href="mailto:hallo@mauyi.nl?subject=Vraag%20over%20mijn%20bestelling">Mail over je bestelling</a>
        </nav>
      </section>
      <section>
        <h2>Pers en publicatie</h2>
        <p>
          Vraag beeld of productinformatie aan voor je artikel. Vermeld de naam van je publicatie en je
          deadline.
        </p>
        <Link className="text-link" href="/press">
          Naar persinformatie
        </Link>
      </section>
      <section id="verkoper">
        <h2>Wie is de verkoper?</h2>
        <Seller />
        <p>{returnNotice}</p>
        <p>
          <Link className="text-link" href="/herroepen">
            Aankoop herroepen
          </Link>
        </p>
        <a className="text-link" href="https://clamz.nl/contact">
          Bedrijfsgegevens van Clamz
        </a>
      </section>
    </Editorial>
  )
}
