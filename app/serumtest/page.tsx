import { Frame } from '@/components/jelly/Store'
import { pageMetadata } from '@/lib/site-metadata'
import SerumTest from '@/components/mauyi/SerumTest'

export const metadata = pageMetadata(
  '/serumtest',
  'Welk gezichtsserum past bij mijn huid? Keuzehulp',
  'Kies een gezichtsserum op basis van je huid, textuur en parfumvoorkeur. Beantwoord vier vragen en bewaar je routinekaart zonder e-mailadres.',
  '/editorial-skin.jpg',
)

export default function Page() {
  return (
    <Frame>
      <main>
        <SerumTest />
      </main>
    </Frame>
  )
}
