import Image from 'next/image'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Frame'
import { bySlug, collectionPreview, productUrl } from '@/lib/collectie'
import { pageMetadata } from '@/lib/site-metadata'
import '../waarom-mauyi/merk.css'

export const metadata = pageMetadata(
  '/philosophy',
  'Hoe we producten vergelijken bij MAUYI',
  'Lees waar je op kunt letten bij een etiket, een make-uptint of je volgende wasdag. Vergelijk voorbeelden uit de productgidsen van MAUYI.',
  '/ontwerpen/foundation-peptiden.webp',
)

function ShadeExample({ slug, label }: { slug: string; label: string }) {
  const product = bySlug.get(slug)
  const tint = product?.options.find((o) => !o.incomplete && o.label === label)
  if (!product || !tint) return null
  return (
    <Link href={productUrl(product) + '?variant=' + encodeURIComponent(tint.id)} className="brand-shade">
      <span style={{ backgroundColor: tint.swatch }} aria-hidden="true" />
      <span>
        {product.name}
        <strong>{tint.label}</strong>
      </span>
    </Link>
  )
}

export default function Page() {
  return (
    <Frame>
      <main className="brand-story">
        <header className="brand-spread brand-compare">
          <div>
            <p className="brand-rubric">Onze filosofie</p>
            <h1>Begin met wat je al hebt</h1>
            <p>
              Als je je dagcrème graag gebruikt, houd die dan. Kijk eerst welke stap je anders wilt doen.
              Reinig je ’s avonds je gezicht bijvoorbeeld liever met een romige melk of met schuim?
            </p>
            <Link
              className="action"
              href={collectionPreview ? '/routine/reinigen' : '/products/reinigingsmelk'}
            >
              {collectionPreview ? 'Vergelijk gezichtsreinigers' : 'Bekijk de reinigingsmelk'}
            </Link>
          </div>
          <figure>
            <Image
              src="/ontwerpen/foundation-peptiden.webp"
              alt="MAUYI Foundation met peptiden"
              fill
              priority
              sizes="(max-width:760px) 100vw, 45vw"
            />
          </figure>
        </header>
        <div className="brand-copy">
          {collectionPreview && (
            <>
              <section>
                <h2>Is jouw tint 20 of 25?</h2>
                <div>
                  <p>
                    Dat hangt af van het product. Bij de foundation heet nummer 20 Medium Neutral. Voor
                    diezelfde naam kom je bij de concealer uit op 25. De dekking en kleur op je huid kunnen
                    verschillen. Bekijk de tint daarom ook bij daglicht.
                  </p>
                  <div className="brand-swatches">
                    <ShadeExample slug="foundation-peptiden" label="20 Medium Neutral" />
                    <ShadeExample slug="concealer" label="25 Medium Neutral" />
                  </div>
                  <Link href="/routine/tint-kiezen" className="text-link">
                    Zo herken je je ondertoon
                  </Link>
                </div>
              </section>
              <section>
                <h2>Wat doe je na het wassen?</h2>
                <div>
                  <p>
                    Verdeel na je shampoo een conditioner over de lengtes en spoel die uit. Wil je daarna nog
                    iets over je vochtige haar verdelen? Daarvoor kun je een krullenmist gebruiken. In de gids
                    zie je wanneer je welk product pakt.
                  </p>
                  <Link href="/routine/krullen" className="text-link">
                    Bekijk de volgorde voor krullen
                  </Link>
                </div>
              </section>
            </>
          )}
          <section>
            <h2>Waar herken je parfum aan?</h2>
            <div>
              <p>
                Zoek op het etiket naar <span lang="fr">Parfum</span> of <span lang="en">Fragrance</span>. Ook
                bergamotolie staat op het etiket van onze reinigingsmelk. Je vindt die terug onder de naam{' '}
                <i lang="en">Citrus Aurantium Bergamia Peel Oil</i>.
              </p>
              <Link className="text-link" href="/products/reinigingsmelk#ingredienten">
                Lees het etiket van de reinigingsmelk
              </Link>
            </div>
          </section>
        </div>
        {collectionPreview && (
          <div className="brand-next">
            <h2>Wat wil je veranderen?</h2>
            <Link className="action" href="/keuzehulp">
              Start de keuzehulp
            </Link>
          </div>
        )}
      </main>
    </Frame>
  )
}
