import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import { Faq, FinalCta, Formula, PromiseStrip, QuizBand, Ritual, SplitPay, Spotlight } from '@/components/mauyi/Sections'
import StickyBuy from '@/components/mauyi/StickyBuy'
import { JournalShelf } from '@/components/jelly/Store'
import Footer from '@/components/Footer'

export const metadata = pageMetadata(
  '/',
  'MAUYI Jelly Serum met hyaluronzuur · Lichte gel voor elke dag',
  'Het MAUYI Jelly Serum: een lichte gel met twee vormen hyaluronzuur, glycerine en fermentlysaat. 30 ml voor €52 inclusief bezorging. Betaal €26 nu en €26 na levering.',
  '/jelly/campagne.webp',
)

export default async function Home() {
  const sales = await jellySalesOpen()
  return <>
    <Navbar/>
    <main>
      <Hero sales={sales}/>
      <PromiseStrip/>
      <div id="het-serum"><Spotlight sales={sales}/></div>
      <Formula/>
      <QuizBand/>
      <Ritual sales={sales}/>
      <SplitPay sales={sales} via="home-split"/>
      <Faq/>
      <div className="j-store"><JournalShelf/></div>
      <FinalCta sales={sales} via="home-final"/>
    </main>
    <Footer/>
    <StickyBuy sales={sales} via="home" href={sales ? undefined : '#home-title'}/>
  </>
}
