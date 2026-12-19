import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { competitors, HUB_URL } from '@/lib/seo-pages'
import Editorial from '@/components/jelly/Editorial'
export const metadata = pageMetadata(
  '/alternatives',
  'Hydraterende serums vergelijken per merk',
  'Vergelijk Jelly Serum met onder meer CeraVe, The Ordinary en Vichy. Bekijk het verschil in textuur, parfum en ingrediënten en bereken de prijs per ml.',
  '/jelly/gel.webp',
)

export default function Page() {
  return (
    <Editorial
      title="Hydraterende serums per merk"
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
        <h2>Welke flacon gebruik je nu?</h2>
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
          Voor het Jelly Serum is dat €39 inclusief bezorging in Nederland, gedeeld door 30 ml. Dat komt uit
          op €1,30 per ml.
        </p>
        <Link className="text-link" href="/shop/gezicht/serums#vergelijken" prefetch={false}>
          Vergelijk twee MAUYI-serums per 100 ml
        </Link>
      </section>
    </Editorial>
  )
}
