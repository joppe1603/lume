import { brandPage } from '@/lib/brand-identity'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Frame'
import { merchant } from '@/lib/merchant'
import { pageMetadata } from '@/lib/site-metadata'
import '../waarom-mauyi/merk.css'

export const metadata = pageMetadata(
  '/press',
  'MAUYI | Perscontact, merkgegevens en beeldmateriaal',
  'Persinformatie voor redacties over MAUYI, de producten en de samenwerking met Selfnamed. Vraag merkbeeld, etiketvoorbeelden en gebruiksrechten aan.',
  '/collectie/sfeer.webp',
)

export default function Page() {
  return (
    <Frame>
      <main className="brand-story brand-press">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandPage('WebPage', '/press', 'Pers en beeld van MAUYI')) }} />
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
                De collectie loopt van gezichtsverzorging, haarverzorging en make-up tot
                lichaamsverzorging, huisgeuren en mini’s.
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
                Zoek je de naam van een tint, de inhoud van een verpakking of de prijs van een product?
                Kies de uitvoering op de productpagina. Voor foto’s en bijschriften kun je ons de link meesturen.
              </p>
              <ul className="brand-index">
                <li><Link href="/shop/gezicht">Gezicht <span>Reiniging, serums en crèmes</span></Link></li>
                <li><Link href="/shop/haar">Haar <span>Van shampoo tot styling</span></Link></li>
                <li><Link href="/shop/make-up">Make-up <span>Kleuren en texturen</span></Link></li>
                <li><Link href="/shop/lichaam">Lichaam <span>Bad en verzorging</span></Link></li>
                <li><Link href="/shop/huis">Thuis <span>Geuren en kaarsen</span></Link></li>
                <li><Link href="/shop/minis">Mini’s <span>Kleine formaten</span></Link></li>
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
