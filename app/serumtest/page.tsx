import { Frame } from '@/components/jelly/Store'
import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import SerumTest from '@/components/mauyi/SerumTest'

export const metadata = pageMetadata(
  '/serumtest',
  'Past het Jelly Serum bij je? Doe de serumtest',
  'Beantwoord vier vragen over je routine, geur en textuur. Krijg direct advies en bewaar je persoonlijke routinekaart zonder e-mailadres.',
  '/jelly/aanbrengen.webp',
)

export default async function Page() {
  const sales = await jellySalesOpen()
  return (
    <Frame>
      <main>
        <SerumTest sales={sales} />
      </main>
    </Frame>
  )
}
