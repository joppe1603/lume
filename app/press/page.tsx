import Link from 'next/link'
import { Frame } from '@/components/jelly/Frame'
import { collectionPreview } from '@/lib/collectie'
import { jellySalesOpen } from '@/lib/jelly-service'
import { merchant } from '@/lib/merchant'
import { pageMetadata } from '@/lib/site-metadata'
import '../waarom-mauyi/merk.css'

export const metadata = pageMetadata(
  '/press',
  'MAUYI | Perscontact, merkgegevens en beeldmateriaal',
  'Persinformatie voor redacties over MAUYI, de producten en de samenwerking met Selfnamed. Vraag merkbeeld, etiketvoorbeelden en gebruiksrechten aan.',
  '/jelly/routine-set.webp',
)

export default async function Page() {
  const sales = await jellySalesOpen()
  return (
    <Frame>
      <main className="brand-story brand-press">
        <header>
          <p className="brand-rubric">Voor redacties</p>
          <h1>Pers &amp; beeld</h1>
          <p>Wil je over MAUYI schrijven? Geef je onderwerp, publicatie en deadline door.</p>
          <a className="action" href={'mailto:' + merchant.contact + '?subject=Persaanvraag%20MAUYI'}>
            Mail {merchant.contact}
          </a>
        </header>
        <div className="brand-copy">
          <section>
            <h2>Het merk in het kort</h2>
            <div>
              <p>
                MAUYI is een Nederlands verzorgingsmerk van {merchant.trader}.
                {collectionPreview &&
                  ' De collectie omvat gidsen voor gezicht, haar, lichaam, make-up, cadeaus, geuren voor thuis en mini’s.'}{' '}
                Selfnamed verzorgt de productie en verzending vanuit Letland.
              </p>
              <Link href="/waarom-mauyi" className="text-link">
                Achtergrond van MAUYI
              </Link>
            </div>
          </section>
          <section>
            <h2>Productnamen en inhoud</h2>
            <div>
              <p>
                De drie producten met een etiketvoorbeeld van Selfnamed staan hieronder.
                {sales
                  ? ' De reinigingsmelk en dagcrème zijn alleen verkrijgbaar in combinatie met het serum.'
                  : ' Bestellen is nog niet mogelijk.'}
              </p>
              <ul className="brand-index">
                <li>
                  <Link href="/products/reinigingsmelk">
                    Reinigingsmelk <span>190 ml</span>
                  </Link>
                </li>
                <li>
                  <Link href="/products/jelly-serum">
                    Jelly Serum <span>30 ml</span>
                  </Link>
                </li>
                <li>
                  <Link href="/products/dagcreme">
                    Dagcrème <span>50 ml</span>
                  </Link>
                </li>
              </ul>
            </div>
          </section>
          <section>
            <h2>Beeld voor publicatie</h2>
            <div>
              <p>
                Vraag het logo of een verpakkingsvoorbeeld aan met vermelding van formaat, kanaal en beoogd
                gebruik. Dan kunnen we de beeldrechten en het bijschrift met je afstemmen.
              </p>
              <p>
                We gebruiken ook digitale verpakkingsontwerpen en campagnebeelden die met AI zijn gemaakt.
                Geef bij publicatie aan om welk soort beeld het gaat.
              </p>
              <Link href="/community#verkoper" className="text-link">
                Gegevens van Clamz
              </Link>
            </div>
          </section>
        </div>
      </main>
    </Frame>
  )
}
