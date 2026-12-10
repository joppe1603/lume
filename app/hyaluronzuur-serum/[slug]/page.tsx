import { notFound } from 'next/navigation'
import { pageMetadataOwnImage } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import { HUB_URL, guideBySlug, guides } from '@/lib/seo-pages'
import { GuidePage } from '@/components/mauyi/SeoTemplates'

export const dynamicParams = false
export function generateStaticParams() { return guides.map(g => ({ slug: g.slug })) }

export function generateMetadata({ params }: { params: { slug: string } }) {
  const g = guideBySlug(params.slug)
  return g ? pageMetadataOwnImage(`${HUB_URL}/${g.slug}`, g.metaTitle, g.description) : {}
}

export default async function Page({ params }: { params: { slug: string } }) {
  const g = guideBySlug(params.slug)
  if (!g) notFound()
  return <GuidePage guide={g} sales={await jellySalesOpen()}/>
}
