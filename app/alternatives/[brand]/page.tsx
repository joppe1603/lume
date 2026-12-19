import { notFound } from 'next/navigation'
import { pageMetadataOwnImage } from '@/lib/site-metadata'
import { competitorBySlug, competitors } from '@/lib/seo-pages'
import { CompetitorPage } from '@/components/mauyi/SeoTemplates'

export const dynamicParams = false
export function generateStaticParams() {
  return competitors.map((c) => ({ brand: c.slug }))
}

export function generateMetadata({ params }: { params: { brand: string } }) {
  const c = competitorBySlug(params.brand)
  return c
    ? pageMetadataOwnImage(
        `/alternatives/${c.slug}`,
        `${c.brand} of MAUYI? Vergelijk textuur en geur`,
        `${c.brand} ${c.product} en MAUYI vergelijken? Bekijk gebruik en ingrediënten en bereken de prijs per ml.`,
      )
    : {}
}

export default function Page({ params }: { params: { brand: string } }) {
  const c = competitorBySlug(params.brand)
  if (!c) notFound()
  return <CompetitorPage c={c} />
}
