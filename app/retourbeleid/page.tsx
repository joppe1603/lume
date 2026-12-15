import Link from 'next/link'
import Editorial from '@/components/jelly/Editorial'
import { pageMetadata } from '@/lib/site-metadata'

const description =
  'Lees waar MAUYI bezorgt, wanneer je een verzendbericht krijgt en hoe je een retour of beschadigde levering meldt.'
export const metadata = pageMetadata(
  '/retourbeleid',
  'Verzending en retourneren',
  description,
  '/jelly/flacon-en-doos.webp',
)

export default function RetourbeleidPage() {
  return (
    <Editorial
      title="Verzending en retour"
      intro="We bezorgen in Nederland. De standaardbezorging zit in de prijs van het Jelly Serum. Na ontvangst heb je 14 dagen bedenktijd."
      actions={
        <nav className="story-nav" aria-label="Op deze pagina">
          <a href="#bezorging">Bezorging</a>
          <a href="#retourneren">Retour aanmelden</a>
          <a href="#terugbetaling">Terugbetaling</a>
        </nav>
      }
      next={{ href: '/community', label: 'Neem contact op met MAUYI' }}
    >
      <section id="bezorging">
        <h2>Bezorging in Nederland</h2>
        <p>
          Eén serum van 30 ml kost €52, twee kosten samen €94 en drie €132. Eén serum met reinigingsmelk en
          dagcrème kost €110. Alle prijzen zijn inclusief btw en standaardbezorging op één Nederlands adres.
          Op de <Link href="/products/jelly-serum#verkrijgbaar">productpagina</Link> zie je wanneer je kunt
          bestellen.
        </p>
        <p>
          Zodra je betaling is bijgeschreven, geven we de bestelling vrij bij de producent in Letland. Vanaf
          die vrijgave duren verwerking en bezorging doorgaans zes werkdagen. Na verzending krijg je de
          verzendgegevens per e-mail.
        </p>
      </section>
      <section id="retourneren">
        <h2>Een retour aanmelden</h2>
        <p>
          Je kunt binnen 14 dagen na ontvangst laten weten dat je van je aankoop afziet. Mail je naam en
          bestelnummer naar <a href="mailto:hallo@mauyi.nl?subject=Retour%20aanmelden">hallo@mauyi.nl</a>. Een
          reden opgeven is vrijwillig. Je krijgt van ons het retouradres en hebt na je melding nog 14 dagen om
          het pakket terug te sturen.
        </p>
        <p>
          Wil je gebruikmaken van de bedenktijd? Laat een eventuele hygiëneverzegeling intact. Wanneer een
          product vanwege hygiëne ongeschikt is om terug te sturen en je die verzegeling hebt verbroken, kan
          het herroepingsrecht vervallen. Bij een gewone retour betaal je zelf de kosten voor terugzending.
        </p>
        <a className="text-link" href="mailto:hallo@mauyi.nl?subject=Retour%20aanmelden">
          Meld een retour per e-mail aan
        </a>
      </section>
      <section id="terugbetaling">
        <h2>Je geld terug</h2>
        <p>
          Bij herroeping van de hele bestelling betalen we het ontvangen bedrag inclusief eventuele
          standaardbezorgkosten binnen 14 dagen na je melding terug via de oorspronkelijke betaalmethode. We
          mogen wachten tot we het pakket of een bewijs van verzending hebben ontvangen. Bewaar dus je
          verzendbewijs.
        </p>
      </section>
      <section>
        <h2>Beschadigd of verkeerd geleverd?</h2>
        <p>
          Mail je bestelnummer en beschrijf wat er is misgegaan. Bij een verkeerde levering of een defect
          nemen wij de nodige retourkosten voor onze rekening. Een foto kan ons helpen het probleem te
          beoordelen.
        </p>
        <a className="text-link" href="mailto:hallo@mauyi.nl?subject=Vraag%20over%20mijn%20levering">
          Meld een probleem met je levering
        </a>
      </section>
    </Editorial>
  )
}
