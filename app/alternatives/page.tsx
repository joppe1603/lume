import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { competitors, HUB_URL } from '@/lib/seo-pages'
import Editorial from '@/components/jelly/Editorial'
export const metadata = pageMetadata(
  '/alternatives',
  'Hyaluronzuur vergelijken per merk | Serum, booster of gel?',
  'Vergelijk hydraterende serums van onder meer CeraVe, The Ordinary en Vichy. Bekijk het verschil in textuur, parfum en ingrediënten en bereken de prijs per ml.',
  '/editorial-texture.jpg',
)

export default function Page() {
  return (
    <Editorial
      title="Hyaluronzuur per merk"
      intro="Vergelijk zeven serums, boosters en gels met MAUYI. Kies je product om de ingrediënten naast elkaar te zien en de prijs per milliliter te berekenen."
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
        <h2>Welk product gebruik je nu?</h2>
        <ul className="story-list">
          {competitors.map((c) => (
            <li key={c.slug}>
              <Link href={'/alternatives/' + c.slug} prefetch={false}>
                <strong>{c.brand}</strong>
                <small>{c.product}{c.slug === 'neutrogena' && ' (VK)'}</small>
                <small>{c.fragrance} · Vergelijk met MAUYI →</small>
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
          ‘Parfumvrij’ betekent dat het merk dit zelf vermeldt. Bij ‘geen parfum vermeld’ staat er geen
          parfum op de geraadpleegde ingrediëntenlijst. Controleer de verpakking van jouw uitvoering.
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
        <Link className="text-link" href={HUB_URL + '#prijs'} prefetch={false}>
          Bereken de prijs per ml met je eigen bedragen
        </Link>
      </section>
    </Editorial>
  )
}
