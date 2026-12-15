import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import { SavedOnReturn } from '@/components/jelly/KeepChoice'
import { Categories } from '@/components/collectie/Collection'
import Hero from '@/components/Hero'
import { Frame } from '@/components/jelly/Store'
import { Faq, Formula } from '@/components/mauyi/Sections'
import ShopSelection from '@/components/jelly/ShopSelection'
import StickyBuy from '@/components/mauyi/StickyBuy'

export const metadata = pageMetadata(
  '/',
  'MAUYI | Gezicht, haar, lichaam en make-up',
  'Ontdek de collectie van MAUYI. Van Jelly Serum tot haarverzorging, make-up en cadeaus. Vergelijk producten en stel je eigen routine samen.',
)

export default async function Home() {
  const sales = await jellySalesOpen()
  return (
    <Frame>
      <main>
        <Hero sales={sales} />
        <SavedOnReturn />
        <Categories home />
        <ShopSelection />
        <Formula />
        <Faq sales={sales} />
      </main>
      <StickyBuy sales={sales} via="home" />
    </Frame>
  )
}
