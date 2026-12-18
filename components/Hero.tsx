import Link from 'next/link'
import prices from '@/lib/collectie/keuzeprijzen.json'

export default function Hero() {
  const milk = prices['gentle-cleansing-milk']
  return (
    <section className="brand-cover" aria-labelledby="home-title">
      <picture>
        <img src="/merk/kust.webp" width="1922" height="818" fetchPriority="high"
          alt="MAUYI Reinigingsmelk aan zee" />
      </picture>
      <div className="ma-intro">
        <small>Het ochtendritueel</small>
        <h1 id="home-title">Een zachte <span>start</span></h1>
        <div>
          <Link className="action" href="/products/reinigingsmelk">
            Shop reinigingsmelk · €{milk.price}
          </Link>
          <Link className="text-link" href="/shop">Collectie</Link>
        </div>
      </div>
    </section>
  )
}
