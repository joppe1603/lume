import Link from 'next/link'

export default function Hero({ finder }: { finder: boolean }) {
  return (
    <section className="brand-cover" aria-labelledby="home-title">
      <picture>
        <img
          src="/merk/kust.webp"
          width="1922"
          height="818"
          fetchPriority="high"
          alt="MAUYI Reinigingsmelk bij de zee, een campagnebeeld voor huid en haar"
        />
      </picture>
      <div className="ma-intro">
        <h1 id="home-title">
          Voor huid <span>&amp; haar</span>
        </h1>
        <p>Van je eerste reiniging tot de laatste krul.</p>
        <div>
          <Link className="action" href="/shop">
            Bekijk de collectie
          </Link>
          {finder && (
            <Link className="text-link" href="/keuzehulp">
              Help me kiezen
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
