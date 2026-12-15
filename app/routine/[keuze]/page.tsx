import { notFound } from 'next/navigation'
import { RoutinePage } from '@/components/collectie/Collection'
import { guideList, guideUrl } from '@/lib/collectie'
import { pageMetadata } from '@/lib/site-metadata'
export const dynamicParams = false
export function generateStaticParams() {
  return guideList.map((g) => ({ keuze: g.slug }))
}
type Params = { params: Promise<{ keuze: string }> }
async function read({ params }: Params) {
  const { keuze } = await params
  const guide = guideList.find((g) => g.slug === keuze)
  if (!guide) notFound()
  return guide
}
export async function generateMetadata(props: Params) {
  const g = await read(props)
  return pageMetadata(
    guideUrl(g),
    g.title,
    g.lead,
    g.group === 'gezicht' ? undefined : '/collectie/sfeer.webp',
  )
}
export default async function Choice(props: Params) {
  return <RoutinePage guide={await read(props)} />
}
