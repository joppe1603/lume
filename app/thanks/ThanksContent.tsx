import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { JELLY_URL } from '@/lib/jelly'

export default function ThanksContent() {
  return (
    <Frame>
      <main className="j-page">
        <h1>Bedankt voor je aanmelding</h1>
        <p>
          Deze pagina hoort bij de eerdere wachtlijst van MAUYI. Voor het Jelly Serum kun je op de
          productpagina de actuele beschikbaarheid bekijken.
        </p>
        <div className="action-row">
          <Link href={JELLY_URL} className="action">
            Bekijk het Jelly Serum
          </Link>
          <Link href="/unsubscribe" className="text-link">
            Afmelden voor de eerdere lijst
          </Link>
        </div>
      </main>
    </Frame>
  )
}
