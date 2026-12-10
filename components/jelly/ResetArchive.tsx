import Link from 'next/link'
import { Frame } from './Store'
import { JELLY_URL } from '@/lib/jelly'
export default function ResetArchive() {
  return <Frame><main className="j-page"><p className="j-kicker">Eerder productconcept</p><h1>Reset Serum</h1>
    <p>Reset Serum was het MAUYI-concept voor een avondserum met retinol en niacinamide. Dit concept is niet te bestellen.</p>
    <p>Het nieuwe Jelly Serum is een andere formule, met prebiotica en hyaluronzuur. Voor de lancering kun je je apart aanmelden.</p>
    <Link className="j-button" href={JELLY_URL}>Bekijk het Jelly Serum →</Link></main></Frame>
}
