import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'

export const metadata = pageMetadata(
  '/press',
  'MAUYI persinformatie en beeld aanvragen',
  'Productgegevens en contact voor redactionele aanvragen over MAUYI.',
  '/jelly/flacon-en-doos.webp',
)

export default function Page() {
  return (
    <Editorial
      title="Pers en beeld"
      intro="Schrijf je over MAUYI? Voor productinformatie, het logo of beeld bij je artikel kun je ons mailen. Vermeld je publicatie en je deadline."
      actions={
        <a className="action" href="mailto:hallo@mauyi.nl?subject=Persaanvraag">
          Stuur een persaanvraag
        </a>
      }
      next={{ href: '/waarom-mauyi', label: 'Lees over MAUYI' }}
    >
      <section>
        <h2>Over het merk</h2>
        <p>
          MAUYI is een Nederlands huidverzorgingsmerk van Clamz. Ons eerste product is het Jelly Serum, een
          hydraterende gel voor onder je gezichtscrème.
        </p>
      </section>
      <section>
        <h2>Productgegevens</h2>
        <dl className="story-facts">
          <div>
            <dt>Product</dt>
            <dd>MAUYI Jelly Serum</dd>
          </div>
          <div>
            <dt>Inhoud</dt>
            <dd>Glazen pipetflacon van 30 ml</dd>
          </div>
          <div>
            <dt>Formule</dt>
            <dd>Met hyaluronzuur, glycerine en Sodium PCA</dd>
          </div>
          <div>
            <dt>Productie</dt>
            <dd>Letland</dd>
          </div>
          <div>
            <dt>Prijs</dt>
            <dd>€52 inclusief btw en bezorging in Nederland</dd>
          </div>
        </dl>
      </section>
      <section>
        <h2>Beeld aanvragen</h2>
        <p>
          Vermeld het formaat, de toepassing en de oplage of het publicatiekanaal in je bericht aan{' '}
          <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>. Onze collectie bevat verpakkingsontwerpen en met
          AI gemaakte campagnebeelden.
        </p>
      </section>
    </Editorial>
  )
}
