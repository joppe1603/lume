import type { Metadata } from 'next'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import '@/components/legal.css'

export const metadata: Metadata = {
  title: 'Algemene voorwaarden',
  description: 'De algemene voorwaarden van MAUYI.',
  robots: { index: false, follow: false },
}

const lastUpdated = '15 december 2026'

export default function VoorwaardenPage() {
  return (
    <Frame>
      <main className="legal-page">
        <header>
          <h1>Algemene voorwaarden</h1>
          <p>Laatst bijgewerkt op {lastUpdated}</p>
        </header>
        <div>
          <section>
            <h2>1. Wie zijn wij</h2>
            <p>
              MAUYI is een merk van Clamz (KvK 42225744). Bekijk de{' '}
              <Link href="/community">bedrijfsgegevens</Link> of mail{' '}
              <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>.
            </p>
          </section>

          <section>
            <h2>2. Toepasselijkheid</h2>
            <p>
              Deze algemene voorwaarden zijn van toepassing op alle bestellingen die via mauyi.nl worden
              geplaatst. Door een bestelling te plaatsen ga je akkoord met deze voorwaarden.
            </p>
          </section>

          <section>
            <h2>3. Bestelling en overeenkomst</h2>
            <p>
              Een overeenkomst komt tot stand op het moment dat je een orderbevestiging per e-mail ontvangt.
              Wij behouden het recht om een bestelling te weigeren of te annuleren, bijvoorbeeld bij
              uitverkoop of vermoed misbruik.
            </p>
          </section>

          <section>
            <h2>4. Prijzen en betaling</h2>
            <p>
              Alle prijzen zijn in euro’s, inclusief btw en standaardbezorging op één Nederlands adres. Eén
              Jelly Serum kost €52, twee kosten €94 en drie €132. Bij het serum kun je één reinigingsmelk voor
              €26 of één dagcrème voor €36 toevoegen. Bij beide samen betaal je €24 voor de melk en €34 voor
              de crème. Je ziet de prijs per artikel in je besteloverzicht.
            </p>
            <p>
              Je kunt de helft bij bestelling en de helft na levering betalen. Voor één serum is dat twee keer
              €26. Voor de set met één serum, de reinigingsmelk en de dagcrème is dat twee keer €55. Je mag
              ook direct alles betalen. Bij het afrekenen zie je de beschikbare betaalmethoden.
            </p>
          </section>

          <section>
            <h2>5. Levering</h2>
            <p>
              Wij leveren binnen Nederland. Bestellingen worden verwerkt en verzonden op werkdagen. Voor Jelly
              Serum start de verwerking na bijschrijving en vrijgave. Verwerking en bezorging duren daarna
              doorgaans zes werkdagen. Zodra je bestelling is verzonden ontvang je een bevestiging per e-mail.
            </p>
          </section>

          <section>
            <h2>6. Retour en herroeping</h2>
            <p>
              Zie ons <Link href="/retourbeleid">retourbeleid</Link> voor volledige informatie over
              retourneren en terugbetalingen.
            </p>
          </section>

          <section>
            <h2>7. Aansprakelijkheid</h2>
            <p>
              MAUYI is niet aansprakelijk voor indirecte schade of gevolgschade. Onze aansprakelijkheid is in
              alle gevallen beperkt tot het bedrag van de betreffende bestelling.
            </p>
          </section>

          <section>
            <h2>8. Intellectueel eigendom</h2>
            <p>
              Alle content op mauyi.nl — teksten, afbeeldingen, logo&apos;s en ontwerpen — is eigendom van
              MAUYI en mag niet worden overgenomen zonder schriftelijke toestemming.
            </p>
          </section>

          <section>
            <h2>9. Toepasselijk recht</h2>
            <p>
              Op deze voorwaarden is Nederlands recht van toepassing. Geschillen worden voorgelegd aan de
              bevoegde rechter in Nederland.
            </p>
          </section>

          <section>
            <h2>10. Contact</h2>
            <p>
              Vragen over deze voorwaarden? Stuur een e-mail naar{' '}
              <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>.
            </p>
          </section>
          <nav className="action-row" aria-label="Meer informatie">
            <Link className="text-link" href="/community">
              Contact met MAUYI
            </Link>
            <Link className="text-link" href="/retourbeleid">
              Verzending en retour
            </Link>
          </nav>
        </div>
      </main>
    </Frame>
  )
}
