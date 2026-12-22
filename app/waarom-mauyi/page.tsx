import { brandPage } from '@/lib/brand-identity'
import Image from 'next/image'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Frame'
import { bySlug, collectionPreview } from '@/lib/collectie'
import prices from '@/lib/collectie/keuzeprijzen.json'
import { pageMetadata } from '@/lib/site-metadata'
import './merk.css'

export const metadata = pageMetadata(
  '/waarom-mauyi',
  'Over MAUYI | Nederlands merk voor verzorging en make-up',
  'Maak kennis met MAUYI, een Nederlands merk voor verzorging en make-up. Lees hoe je een uitvoering kiest en wie je pakket klaarmaakt.',
  '/merk/geven.webp',
)

export default function Page() {
  return (
    <Frame>
      <main className="brand-story">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandPage('AboutPage', '/waarom-mauyi', 'Over MAUYI')) }} />
        <header className="brand-spread" id="merk">
          <div>
            <p className="brand-rubric">Over MAUYI</p>
            <h1>Wat is MAUYI?</h1>
            <p>
              {collectionPreview
                ? 'MAUYI is een Nederlands merk van Clamz voor gezichtsverzorging, haarverzorging, lichaamsverzorging en make-up. Vergelijk bijvoorbeeld twee crèmes op textuur of kies een tint die bij je foundation past.'
                : 'Misschien gebruik je al jaren dezelfde crème en zoek je alleen een andere reiniger. Bij MAUYI kun je per stap uitzoeken wat bij je past.'}
            </p>
            <Link href="/shop" className="action">
              Bekijk de collectie
            </Link>
          </div>
          <figure>
            <Image
              src="/merk/geven.webp"
              alt="MAUYI-cadeaudoos in de zon aan zee"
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
                  Gember en kardemom vind je in twee flessen. Wil je amber naast je wastafel of liever groen?
                  Vergelijk de twee uitvoeringen van de hand- en bodywash.
                </p>
                <div className="brand-swatches">
                  {bySlug
                    .get('hand-en-bodywash')
                    ?.options.filter((o) => !o.incomplete && Object.hasOwn(prices, o.id) && o.label.startsWith('Gember en kardemom · '))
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
                          Gember en kardemom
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
            <h2>Van flacon tot etiket</h2>
            <div>
              <p>
                Kies eerst de geur, tint of inhoud. Op de productpagina zie je bij de gekozen uitvoering
                de prijs, de verpakking en het gebruik. Bewaar je favorieten om ze naast elkaar te leggen.
              </p>
              <p>
                In de galerij vind je ook digitale ontwerpen en campagnebeelden. Controleer voor gebruik
                de volledige ingrediëntenlijst op je eigen verpakking.
              </p>
              <Link className="text-link" href="/philosophy">
                Zo vergelijk je producten
              </Link>
            </div>
          </section>
          <section>
            <h2>Wie maakt je pakket klaar?</h2>
            <div>
              <p>
                Clamz is de verkoper en je aanspreekpunt voor vragen,
                klachten en retouren. Onze partner Selfnamed verzorgt de productie, verpakking en verzending
                vanuit Letland naar je adres in Nederland.
              </p>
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
