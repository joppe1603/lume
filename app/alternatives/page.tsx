import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { competitors, HUB_URL } from '@/lib/seo-pages'
import Editorial from '@/components/jelly/Editorial'
export const metadata = pageMetadata(
  '/alternatives',
  'Hydraterende serums vergelijken per merk',
  'Vergelijk hydraterende serums van onder meer CeraVe, The Ordinary en Vichy. Bekijk het verschil in textuur, parfum en ingrediënten en bereken de prijs per ml.',
  '/editorial-texture.jpg',
)

export default function Page() {
  return (
    <Editorial
      title="Hydraterende serums per merk"
      intro="Misschien wil je precies zo’n lichte gel als je nu gebruikt, maar dan zonder geur. Of je wilt weten wat twee flacons van verschillend formaat nu echt kosten."
      image="/editorial-texture.jpg"
      alt="Een druppel uit een pipet"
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
      next={{ href: '/shop/gezicht/serums', label: 'Vergelijk MAUYI-serums' }}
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
          Gebruik je liever iets zonder toegevoegd parfum? Controleer de hele ingrediëntenlijst van
          de gekozen uitvoering op de verpakking.
        </p>
        <Link className="text-link" href="/ingredients#etiketcheck">
          Controleer je eigen etiket
        </Link>
      </section>
      <section>
        <h2>Wat kost een milliliter?</h2>
        <p>
          Tel de bezorgkosten op bij de prijs van een flacon. Deel dat bedrag door de inhoud in milliliters.
          Zo vergelijk je ook verschillende formaten.
        </p>
        <p>
          Stel dat een flacon van 30 ml inclusief bezorgen €30 kost. Je betaalt €1 per ml. Een flacon
          van 50 ml voor €40 kost €0,80 per ml. De tweede is per ml voordeliger als je hem ook opmaakt.
        </p>
        <Link className="text-link" href="/shop/gezicht/serums#vergelijken" prefetch={false}>
          Vergelijk twee MAUYI-serums per 100 ml
        </Link>
      </section>
    </Editorial>
  )
}
