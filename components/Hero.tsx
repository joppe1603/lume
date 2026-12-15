import Link from 'next/link'
import { JELLY_PRICE, JELLY_URL } from '@/lib/jelly'
import { LaunchButton } from './mauyi/LaunchPanel'

export default function Hero({ sales }: { sales: boolean }) {
  return (
    <section
      className="water-cover"
      aria-labelledby="home-title"
      data-hide-sticky
      data-product-slug="jelly-serum"
      data-product-name="Jelly Serum"
      data-product-list="homepage"
      data-track-product-impression="true"
    >
      <picture>
        <source
          media="(max-width: 575px) and (min-height: 790px) and (max-aspect-ratio: 15/32)"
          srcSet="/jelly/water-mobiel.webp"
        />
        <img
          src="/jelly/water.webp"
          width="1774"
          height="887"
          fetchPriority="high"
          alt="MAUYI Jelly Serum in een glazen pipetflacon in ondiep water"
        />
      </picture>
      <div className="cover-copy">
        <h1 id="home-title">Jelly Serum</h1>
        <p>Een hydraterende gel met hyaluronzuur en glycerine voor onder je crème.</p>
        <div className="cover-price">
          <strong>€{JELLY_PRICE}</strong> voor 30 ml <span>Incl. bezorging in Nederland</span>
        </div>
        <div className="action-row">
          <Link className="action" href={JELLY_URL + '?via=homepage' + (sales ? '#verkrijgbaar' : '')}>
            {sales ? 'Bestel het serum' : 'Bekijk het serum'}
          </Link>
          {sales ? (
            <Link className="text-link" href="/serumtest?via=homepage">
              Doe de serumtest
            </Link>
          ) : (
            <LaunchButton source="home-hero" className="text-link">
              Geef me een seintje
            </LaunchButton>
          )}
        </div>
      </div>
    </section>
  )
}
