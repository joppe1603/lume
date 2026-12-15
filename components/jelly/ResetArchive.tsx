import Link from 'next/link'
import { Frame } from './Store'
import { JELLY_URL } from '@/lib/jelly'
export default function ResetArchive() {
  return (
    <Frame>
      <main className="j-page">
        <p className="j-kicker">Eerder productconcept</p>
        <h1>Reset Serum</h1>
        <p>
          Reset Serum was het MAUYI-concept voor een avondserum met retinol en niacinamide. Dit concept is
          niet te bestellen.
        </p>
        <p>
          Het nieuwe Jelly Serum is een andere formule, met glycerine en hyaluronzuur. Bij het Jelly Serum
          vind je de ingrediëntenlijst, prijs en actuele beschikbaarheid.
        </p>
        <Link className="j-button" href={JELLY_URL}>
          Bekijk het Jelly Serum
        </Link>
      </main>
    </Frame>
  )
}
