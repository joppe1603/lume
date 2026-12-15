import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'

export const metadata = pageMetadata(
  '/waarom-mauyi',
  'Over MAUYI en het Jelly Serum',
  'MAUYI is een Nederlands huidverzorgingsmerk. Maak kennis met ons eerste serum en lees waar het wordt gemaakt en hoe het bij je thuis komt.',
  '/jelly/plank.webp',
)

export default function Page() {
  return (
    <Editorial
      title="Eén plek op je badkamerplank"
      intro="Je hebt al een reiniger die je fijn vindt. En een crème die je steeds opnieuw koopt. We begonnen MAUYI met de vraag wat daar nog tussen zou passen."
      image="/jelly/plank.webp"
      alt="De flacon op een wastafel in de ochtendzon"
      actions={
        <Link className="text-link" href="/products/jelly-serum?via=waarom-mauyi">
          Maak kennis met het Jelly Serum
        </Link>
      }
      product="waarom-mauyi"
      next={{ href: '/philosophy', label: 'Hoe we producten kiezen' }}
    >
      <section>
        <h2>Waarom een gel?</h2>
        <p>
          Een waterig serum loopt al snel tussen je vingers door. Een volle crème heb je misschien al. Voor
          ons eerste product kozen we een textuur die even op je vingertop blijft liggen en zich daarna dun
          laat verdelen.
        </p>
        <p>
          Dat werd het Jelly Serum, een hydraterende gel met glycerine, Sodium PCA en twee vormen van
          hyaluronzuur.
        </p>
        <Link href="/science" className="text-link">
          Zo krijgt de gel zijn textuur
        </Link>
      </section>
      <section>
        <h2>Van Letland naar je badkamer</h2>
        <p>
          MAUYI is een Nederlands merk van Clamz. Voor het serum werken we samen met een cosmeticaproducent in
          Letland. Daar wordt de formule gemaakt en afgevuld in een glazen flacon met pipet.
        </p>
        <p>
          Je bestelling gaat vanuit de producent rechtstreeks naar je adres in Nederland. Voor vragen over je
          pakket, een retour of de ingrediënten kun je bij ons terecht.
        </p>
        <Link href="/community" className="text-link">
          Neem contact op met MAUYI
        </Link>
      </section>
      <section>
        <h2>Wat je vooraf wilt weten</h2>
        <dl className="story-facts">
          <div>
            <dt>Inhoud</dt>
            <dd>30 ml in een glazen pipetflacon</dd>
          </div>
          <div>
            <dt>Prijs</dt>
            <dd>€52 inclusief btw en bezorging in Nederland</dd>
          </div>
          <div>
            <dt>Geur</dt>
            <dd>Bevat parfum en patchoeli-olie</dd>
          </div>
          <div>
            <dt>Gebruik</dt>
            <dd>Na je reiniger en vóór je crème</dd>
          </div>
        </dl>
        <Link className="text-link" href="/ingredients#inci">
          Lees het etiket
        </Link>
      </section>
    </Editorial>
  )
}
