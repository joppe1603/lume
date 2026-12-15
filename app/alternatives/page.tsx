import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { competitors, HUB_URL } from '@/lib/seo-pages'
import Editorial from '@/components/jelly/Editorial'
export const metadata = pageMetadata(
  '/alternatives',
  'Welk hydraterend serum past bij je routine?',
  'Vergelijk MAUYI met zeven andere producten. Bekijk de ingrediënten, de textuur en de geur en leer hoe je de prijs per ml berekent.',
  '/jelly/gel.webp',
)

export default function Page() {
  return (
    <Editorial
      title="Welk serum past bij je?"
      intro="Misschien wil je precies zo’n lichte gel als je nu gebruikt, maar dan zonder geur. Of je wilt weten wat twee flacons van verschillend formaat nu echt kosten."
      image="/jelly/gel.webp"
      alt="Een dunne streek gel in daglicht"
      actions={
        <>
          <a className="action" href="#merken">
            Kies een merk
          </a>
          <Link className="text-link" href={HUB_URL + '#vergelijken'}>
            Bekijk de tabel
          </Link>
        </>
      }
      product="alternatives"
      next={{ href: '/serumtest?via=alternatives', label: 'Doe de serumtest' }}
    >
      <section id="merken">
        <h2>Vergelijk met MAUYI</h2>
        <ul className="story-list">
          {competitors.map((c) => (
            <li key={c.slug}>
              <Link href={'/alternatives/' + c.slug}>
                <strong>{c.brand}</strong>
                <small>{c.product}</small>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Wat wil je op je huid voelen?</h2>
        <p>
          Zoek je een dunne laag onder je eigen crème of juist één vollere stap na het reinigen? Kijk bij de
          vergelijking ook of het product een serum, een booster of een gelcrème is.
        </p>
        <p>
          Gebruik je liever parfumvrij? Het Jelly Serum bevat parfum, alcohol en patchoeli-olie. Controleer
          bij elk alternatief de ingrediëntenlijst op de verpakking.
        </p>
        <Link className="text-link" href="/ingredients#inci">
          Bekijk het etiket van MAUYI
        </Link>
      </section>
      <section>
        <h2>Wat kost een milliliter?</h2>
        <p>
          Tel de bezorgkosten op bij de prijs van een flacon. Deel dat bedrag door de inhoud in milliliters.
          Zo vergelijk je ook verschillende formaten.
        </p>
        <p>
          Voor het Jelly Serum is dat €52 inclusief bezorging in Nederland, gedeeld door 30 ml. Dat komt uit
          op €1,73 per ml.
        </p>
      </section>
    </Editorial>
  )
}
