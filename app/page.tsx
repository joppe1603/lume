import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HeroProductSpotlight, { HomeRoutine } from '@/components/HeroProductSpotlight'
import { JournalShelf } from '@/components/jelly/Store'
import Footer from '@/components/Footer'
export const metadata: Metadata = {
  title:{absolute:'MAUYI — Jelly Serum voor dagelijkse hydratatie'},
  description:'Ontdek MAUYI Jelly Serum met prebiotica en hyaluronzuur. Bekijk de formule, de dagelijkse routine en het MAUYI Journal. 30 ml, €52 inclusief Nederlandse bezorging.',
  alternates:{canonical:'https://mauyi.nl'},
}
export default function Home(){return <><Navbar/><main><Hero/><HeroProductSpotlight/><HomeRoutine/><div className="j-store"><JournalShelf/></div></main><Footer/></>}
