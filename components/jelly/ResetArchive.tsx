import Link from 'next/link'
import { Frame } from './Store'

export default function ResetArchive() {
  return (
    <Frame>
      <main className="j-page">
        <p className="j-kicker">Productarchief</p>
        <h1>Reset Serum</h1>
        <p>
          Reset Serum was een concept voor een avondserum met retinol en niacinamide.
          Je kunt deze formule niet bestellen bij MAUYI.
        </p>
        <h2>Welk ingrediënt zoek je?</h2>
        <p>
          Voor niacinamide is er het{' '}
          <Link href="/products/niacinamide-exosomen-serum">parfumvrije serum met niacinamide en exosomen</Link>.
          Wil je de twee ingrediënten in je routine combineren? Lees dan de{' '}
          <Link href="/journal/retinol-niacinamide-samen-gebruiken">gids over retinol en niacinamide</Link>.
        </p>
        <p>
          Zoek je een alternatief voor retinol? Bekijk het{' '}
          <Link href="/products/retinol-alternatief-serum">serum met Bidens pilosa</Link> of het{' '}
          <Link href="/products/olieserum-retinol-alternatief">olieserum met bakuchiol</Link>.
          Deze producten hebben een andere samenstelling dan Reset Serum.
        </p>
        <Link className="j-button" href="/shop/gezicht/serums">
          Bekijk alle gezichtsserums
        </Link>
      </main>
    </Frame>
  )
}
