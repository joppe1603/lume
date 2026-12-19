import { notFound } from 'next/navigation'
import { SelectionPage } from '@/components/collectie/Collection'
import { categoryImage, shelves } from '@/lib/collectie/themas'
import { pageMetadata } from '@/lib/site-metadata'

type Props = { params: { collectie: string; thema: string } }
export const dynamicParams = false
export const revalidate = 60
export function generateStaticParams() {
  return shelves.map(s => ({ collectie: s.group, thema: s.slug }))
}

function findSelection({ params }: Props) {
  const page = shelves.find(s => s.group === params.collectie && s.slug === params.thema)
  if (!page) notFound()
  return page
}

export function generateMetadata(props: Props) {
  const page = findSelection(props)
  return pageMetadata(page.path, page.title, page.intro, categoryImage(page.items[0]))
}

export default function Selection(props: Props) {
  return <SelectionPage page={findSelection(props)} />
}
