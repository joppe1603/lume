import { pageMetadata } from '@/lib/site-metadata'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HeroProductSpotlight, { HomeRoutine, HomeSerumChoice } from '@/components/HeroProductSpotlight'
import { JournalShelf } from '@/components/jelly/Store'
import Footer from '@/components/Footer'
export const metadata = pageMetadata(
  '/',
  'Jelly Serum voor dagelijkse hydratatie',
  'Ontdek het MAUYI Jelly Serum met hyaluronzuur en glycerine, de ingrediënten en de routine. 30 ml voor €52 inclusief bezorging in Nederland.',
  '/jelly/campagne.webp',
)

export default function Home(){return <><Navbar/><main><Hero/><HeroProductSpotlight/><HomeRoutine/><HomeSerumChoice/><div className="j-store"><JournalShelf/></div></main><Footer/></>}
