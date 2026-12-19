import { Frame } from '@/components/jelly/Store'
import { pageMetadata } from '@/lib/site-metadata'
import SerumTest from '@/components/mauyi/SerumTest'

export const metadata = pageMetadata(
  '/serumtest',
  'Welk serum past bij je routine? Doe de serumtest',
  'Beantwoord vier vragen over je routine, geur en textuur. Krijg direct advies en bewaar je persoonlijke routinekaart zonder e-mailadres.',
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
