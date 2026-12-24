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
        <h1 id="home-title">Minder flessen. <span>Alles verzorgd.</span></h1>
        <p>Eén merk voor je gezicht, haar en lichaam. Met producten die meer doen dan één ding.</p>
        <div>
          <Link className="action" href="#begin">
            Kies je eerste product
          </Link>
          <Link className="text-link" href="#basis">Bekijk De Basis</Link>
        </div>
      </div>
    </section>
  )
}
