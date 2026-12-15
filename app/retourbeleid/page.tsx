import { jellySalesOpen } from '@/lib/jelly-service'
import Link from 'next/link'
import Editorial from '@/components/jelly/Editorial'
import { pageMetadata } from '@/lib/site-metadata'
import { shippingText } from '@/lib/merchant'
import { WithdrawalRights } from '@/components/jelly/Merchant'
export const metadata = pageMetadata(
  '/retourbeleid',
  'Verzending en retourneren',
  'Waar MAUYI bezorgt en hoe je je aankoop kunt herroepen of een klacht meldt.',
  '/jelly/flacon-en-doos.webp',
)
export default async function ReturnPolicy() {
  const sales = await jellySalesOpen()
  return (
    <Editorial
      title="Verzending en retour"
      intro={
        sales
          ? 'Je bestelt bij Clamz. Bezorging in Nederland zit in de prijs. Na ontvangst heb je 14 dagen bedenktijd.'
          : 'Je kunt nog niet bestellen. De bezorginformatie hieronder geldt bij de start van de verkoop van Jelly Serum en de bijbehorende sets.'
      }
      actions={
        <>
          <Link className="action" href="/herroepen">
            Aankoop herroepen
          </Link>
          <a className="text-link" href="#bezorging">
            Bezorging
          </a>
          <a className="text-link" href="#terugbetaling">
            Terugbetaling
          </a>
        </>
      }
      next={{ href: '/community', label: 'Contact met Clamz' }}
    >
      <section id="bezorging">
        <h2>{sales ? 'Bezorging in Nederland' : 'Bezorging bij de start van de serumverkoop'}</h2>
        <p>
          {shippingText} Wij sturen je de verzendgegevens. Wij blijven verantwoordelijk voor je pakket totdat
          jij of de door jou aangewezen ontvanger het in handen heeft.
        </p>
        <p>
          Duurt het langer dan afgesproken of raakt het pakket zoek?{' '}
          <Link href="/community">Neem contact op met Clamz</Link>. Je hoeft de vervoerder niet zelf aan te
          spreken. In de <Link href="/voorwaarden">verkoopvoorwaarden</Link> staan ook je rechten bij
          vertraging.
        </p>
      </section>
      <section id="retourneren">
        <h2>Je bedenktijd gebruiken</h2>
        <p>
          Laat ons uiterlijk 14 dagen vanaf de dag na ontvangst weten dat je de aankoop herroept. Bij meerdere
          pakketten van één bestelling gaat de termijn in na het laatste pakket. Je mag ook vóór ontvangst
          herroepen. Je hoeft geen reden te geven.
        </p>
        <p>
          <Link className="text-link" href="/herroepen">
            Aankoop herroepen
          </Link>
        </p>
        <p>
          Je kunt ook mailen naar <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>, bellen, een brief sturen
          naar <Link href="/community#verkoper">Clamz</Link> of het{' '}
          <Link href="/voorwaarden#modelformulier">modelformulier</Link> gebruiken. Een duidelijke verklaring
          volstaat.
        </p>
      </section>
      <section id="terugbetaling">
        <h2>Terugsturen en terugbetaling</h2>
        <WithdrawalRights />
      </section>
      <section>
        <h2>Beschadigd of verkeerd geleverd?</h2>
        <p>
          Je hebt recht op een product dat voldoet aan wat je mag verwachten. Laat ons weten wat er mis is. Je
          wettelijke garantie blijft gelden na de bedenktijd. Wij zorgen voor een kosteloze oplossing.
        </p>
        <a className="text-link" href="mailto:hallo@mauyi.nl?subject=Probleem%20met%20mijn%20levering">
          Meld een probleem met je levering
        </a>
      </section>
    </Editorial>
  )
}
