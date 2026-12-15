import Link from 'next/link'
import { JELLY_URL } from '@/lib/jelly'
import OrderButton from './jelly/OrderButton'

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
        <p>Een lichte gel met hyaluronzuur. Draag hem onder je eigen crème.</p>
        <div className="cover-price">
          30 ml <span>Incl. bezorging in Nederland</span>
          {!sales && <span>€52</span>}
        </div>
        <div className="action-row">
          {sales ? (
            <OrderButton sales={sales} source="home-hero" compact />
          ) : (
            <Link className="action" href={JELLY_URL + '?via=homepage'}>
              Bekijk Jelly Serum
            </Link>
          )}
          <Link className="text-link" href={sales ? JELLY_URL + '?via=homepage' : '/shop'}>
            {sales ? 'Productdetails' : 'Alle producten'}
          </Link>
        </div>
      </div>
    </section>
  )
}
