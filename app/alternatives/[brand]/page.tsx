import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import { competitorBySlug, competitors } from '@/lib/seo-pages'
import { CompetitorPage } from '@/components/mauyi/SeoTemplates'

export const dynamicParams = false
export function generateStaticParams() { return competitors.map(c => ({ brand: c.slug })) }

export function generateMetadata({ params }: { params: { brand: string } }) {
  const c = competitorBySlug(params.brand)
  return c ? pageMetadata(`/alternatives/${c.slug}`,
    `${c.brand} ${c.product} alternatief? Eerlijk vergeleken met MAUYI`,
    `${c.brand} ${c.product} of het MAUYI Jelly Serum? Textuur, parfum en prijs per ml naast elkaar, plus wanneer je beter voor ${c.brand} kiest.`,
    '/jelly/textuur.webp') : {}
}

export default async function Page({ params }: { params: { brand: string } }) {
  const c = competitorBySlug(params.brand)
  if (!c) notFound()
  return <CompetitorPage c={c} sales={await jellySalesOpen()}/>
}
