import Link from 'next/link'
import type { Metadata } from 'next'
import { Frame } from '@/components/jelly/Store'
import { JELLY_URL } from '@/lib/jelly'

export const metadata: Metadata = {
  title: 'Pagina niet gevonden',
  robots: { index: false },
}

export default function NotFound() {
  return <Frame><main className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
    <p className="j-kicker">404</p>
    <h1 className="mt-3 font-serif text-5xl sm:text-6xl">Pagina niet gevonden</h1>
    <p className="mt-5 max-w-lg text-stone-700">Via het paginaoverzicht vind je onze ingrediënten, artikelen en klantenservice.</p>
    <div className="mt-8 flex flex-wrap items-center gap-6">
      <Link href="/sitemap" className="j-button">Bekijk het paginaoverzicht <span aria-hidden="true">→</span></Link>
      <Link href={JELLY_URL} className="underline underline-offset-4">Naar het Jelly Serum</Link>
    </div>
  </main></Frame>
}
