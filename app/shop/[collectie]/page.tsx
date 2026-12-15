import { notFound } from 'next/navigation'
import { Category } from '@/components/collectie/Collection'
import { departments, groupUrl } from '@/lib/collectie'
import { pageMetadata } from '@/lib/site-metadata'
export const dynamicParams = false
export function generateStaticParams() {
  return departments.map((g) => ({ collectie: g.slug }))
}
type Params = { params: Promise<{ collectie: string }> }
async function read({ params }: Params) {
  const { collectie } = await params
  const group = departments.find((g) => g.slug === collectie)
  if (!group) notFound()
  return group
}
export async function generateMetadata(props: Params) {
  const g = await read(props)
  return {
    ...pageMetadata(groupUrl(g), g.title + ' en keuzehulp', g.intro, '/collectie/sfeer.webp'),
    robots: { index: true, follow: true },
  }
}
export default async function Group(props: Params) {
  return <Category group={await read(props)} />
}
