import Link from 'next/link'
import type { Metadata } from 'next'
import { Frame } from '@/components/jelly/Store'
import { JELLY_URL } from '@/lib/jelly'

export const metadata: Metadata = {
  title: 'Pagina niet gevonden',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <Frame>
      <main className="j-page">
        <p className="j-kicker">404</p>
        <h1>Pagina niet gevonden</h1>
        <p>
          Deze link werkt niet meer. In het paginaoverzicht kun je zoeken naar een product, artikel of
          antwoord op je vraag.
        </p>
        <div className="action-row">
          <Link href={JELLY_URL} className="action">
            Bekijk het Jelly Serum
          </Link>
          <Link href="/sitemap" className="text-link">
            Alle pagina’s
          </Link>
        </div>
      </main>
    </Frame>
  )
}
