import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="brand-cover" aria-labelledby="home-title">
      <picture>
        {/* The wide original covers a tall mobile frame. Match its uncropped width. */}
        <Image
          src="/merk/kust.webp"
          width={1922}
          height={818}
          sizes="(max-width: 760px) clamp(1022px, 273vw, 1446px), (max-width: 980px) 1069px, max(1175px, 100vw)"
          priority
          fetchPriority="high"
          alt="MAUYI Reinigingsmelk aan zee"
        />
      </picture>
      <div className="ma-intro">
        <small>Verzorging en make-up</small>
        <h1 id="home-title">Van huid <span>tot haar</span></h1>
        <div>
          <Link className="action" href="/shop">
            Shop de collectie
          </Link>
          <Link className="text-link" href="/keuzehulp">Help me kiezen</Link>
        </div>
      </div>
    </section>
  )
}
