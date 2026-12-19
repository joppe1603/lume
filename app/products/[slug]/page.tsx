import { FamilyPage } from '@/components/collectie/Collection'
import { previews } from '@/lib/collectie'
import { productGuideMeta } from '@/lib/collectie/advies'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export const dynamicParams = false

type Props = {
  params: Promise<{ slug: string }>
  searchParams?: { variant?: string | string[] }
}

export function generateStaticParams() {
  return previews.map(({ slug }) => ({ slug }))
}

async function findFamily(params: Props['params']) {
  const { slug } = await params
  const family = previews.find((product) => product.slug === slug)
  if (!family) notFound()
  return family
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return productGuideMeta(await findFamily(params))
}

export default async function ProductPage({ params, searchParams }: Props) {
  const family = await findFamily(params)
  // Only configurable families need to read the query string.
  const variant = family.options.length > 1 ? searchParams?.variant : undefined
  return <FamilyPage product={family} requested={Array.isArray(variant) ? variant[0] : variant} />
}
