import type { Metadata } from 'next'
import { JellyStore } from '@/components/jelly/Store'
export const metadata: Metadata = {
  title:'Jelly Serum met hyaluronzuur · 30 ml',
  description:'Ontdek de ingrediënten en het gebruik van MAUYI Jelly Serum. €52 voor 30 ml inclusief bezorging in Nederland.',
  alternates:{canonical:'https://mauyi.nl/products/jelly-serum'},
  openGraph:{title:'MAUYI Jelly Serum',description:'30 ml · €52 inclusief bezorging in Nederland',images:['/jelly/hero.webp']},
}
export default function Product(){return <JellyStore/>}
