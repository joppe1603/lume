import Image from 'next/image'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Frame'
import { bySlug, collectionPreview } from '@/lib/collectie'
import { jellySalesOpen } from '@/lib/jelly-service'
import { pageMetadata } from '@/lib/site-metadata'
import './merk.css'

export const metadata = pageMetadata(
  '/waarom-mauyi',
  'Over MAUYI | Van ontwerp tot badkamerplank',
  'Maak kennis met het Nederlandse merk MAUYI. Bekijk de productgidsen, herken een verpakkingsontwerp en lees wat Clamz en Selfnamed doen.',
  '/jelly/routine-set.webp',
)

export default async function Page() {
  const sales = await jellySalesOpen()
  return (
    <Frame>
      <main className="brand-story">
        <header className="brand-spread">
          <div>
            <p className="brand-rubric">Over MAUYI</p>
            <h1>Wat staat er op jouw plank?</h1>
            <p>
              {collectionPreview
                ? 'Van de crème die je al jaren gebruikt tot een nieuwe mist voor je krullen. MAUYI is een Nederlands merk voor verzorging en make-up. In onze gidsen vergelijk je geuren, tinten en texturen.'
                : 'Misschien gebruik je al jaren dezelfde crème en zoek je alleen een andere reiniger. Bij MAUYI kun je per stap uitzoeken wat bij je past.'}
            </p>
            <Link href="/shop" className="action">
              Bekijk de collectie
            </Link>
          </div>
          <figure>
            <Image
              src="/jelly/routine-set.webp"
              alt="Campagnebeeld van de MAUYI-reinigingsmelk, het gezichtsserum en de dagcrème"
              fill
              priority
              sizes="(max-width:760px) 100vw, 52vw"
            />
          </figure>
        </header>
        <div className="brand-copy">
          {collectionPreview && (
            <section>
              <h2>De geur van je douchegel</h2>
              <div>
                <p>
                  Houd je van grapefruit? Voor dezelfde geur kun je uit twee flessen kiezen. Hieronder zie je
                  de kleuren van beide ontwerpen. Ook de douchegel met gember en kardemom heeft een groene en
                  een amberkleurige uitvoering.
                </p>
                <div className="brand-swatches">
                  {bySlug
                    .get('hand-en-bodywash')
                    ?.options.filter((o) => !o.incomplete && o.label.startsWith('Grapefruit · '))
                    .map((o) => (
                      <Link
                        key={o.id}
                        href={'/products/hand-en-bodywash?variant=' + encodeURIComponent(o.id)}
                        className="brand-shade"
                      >
                        <span
                          className={o.label.includes('groene') ? 'brand-fern' : 'brand-amber'}
                          aria-hidden="true"
                        />
                        <span>
                          Grapefruit
                          <strong>{o.label.includes('groene') ? 'Groene fles' : 'Amberkleurige fles'}</strong>
                        </span>
                      </Link>
                    ))}
                </div>
                <Link className="text-link" href="/products/hand-en-bodywash">
                  Bekijk alle geuren
                </Link>
              </div>
            </section>
          )}
          <section>
            <h2>Van ontwerp tot etiket</h2>
            <div>
              <p>
                Voor onze reinigingsmelk, het Jelly Serum en de dagcrème heeft Selfnamed de verpakkingen met
                het MAUYI-etiket in beeld gebracht. Op de productpagina staan de naam en de inhoud bij de
                foto. Kies in de galerij de achterkant voor het etiket of open de ingrediëntenlijst om die in
                het groot te lezen.
              </p>
              {collectionPreview && (
                <p>
                  De andere productgidsen tonen onze ontwerpen. Je kunt uitvoeringen vergelijken en een
                  favoriet bewaren. Deze producten zijn nog niet te bestellen.
                </p>
              )}
              <Link className="text-link" href="/philosophy">
                Zo vergelijk je producten
              </Link>
            </div>
          </section>
          <section>
            <h2>Wie maakt je pakket klaar?</h2>
            <div>
              <p>
                MAUYI is een Nederlands merk van Clamz. Clamz is de verkoper en je aanspreekpunt voor vragen,
                klachten en retouren. Onze partner Selfnamed verzorgt de productie, verpakking en verzending
                vanuit Letland naar je adres in Nederland.
              </p>
              {!sales && <p>De winkel is nog gesloten voor bestellingen.</p>}
              <Link className="text-link" href="/community#verkoper">
                Contact en bedrijfsgegevens
              </Link>
            </div>
          </section>
        </div>
      </main>
    </Frame>
  )
}
