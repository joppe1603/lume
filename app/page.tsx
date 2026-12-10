import type { Metadata } from 'next'
import { JellyStore } from '@/components/jelly/Store'
export const metadata: Metadata = {
  title: {absolute:'MAUYI — Jelly Serum met hyaluronzuur'},
  description:'Ontdek MAUYI Jelly Serum. Een lichte gel met hyaluronzuur, prebiotica en Sodium PCA. 30 ml, €52 inclusief bezorging in Nederland.',
  alternates:{canonical:'https://mauyi.nl'},
}
export default function Home(){return <JellyStore home/>}
