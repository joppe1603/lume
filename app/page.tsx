import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import Hero from '@/components/Hero'
import { Frame, JournalShelf } from '@/components/jelly/Store'
import { DuoBand, Faq, FinalCta, Formula, QuizBand } from '@/components/mauyi/Sections'
import { SerumRoutine } from '@/components/jelly/ProductDecision'
import StickyBuy from '@/components/mauyi/StickyBuy'

export const metadata = pageMetadata(
  '/',
  'MAUYI Jelly Serum met hyaluronzuur',
  'Ontdek het Jelly Serum van MAUYI. Een lichte gel met hyaluronzuur en glycerine voor onder je crème. €52 voor 30 ml, inclusief bezorging in Nederland.',
)

export default async function Home() {
  const sales = await jellySalesOpen()
  return (
    <Frame>
      <main>
        <Hero sales={sales} />
        <Formula />
        <SerumRoutine />
        <QuizBand />
        <DuoBand />
        <JournalShelf />
        <Faq sales={sales} />
        <FinalCta sales={sales} via="home-final" />
      </main>
      <StickyBuy sales={sales} via="home" />
    </Frame>
  )
}
