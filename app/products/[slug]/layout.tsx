import { previews } from '@/lib/collectie'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  params: Promise<{ slug: string }>
}

export default async function ProductLayout({ children, params }: Props) {
  // Reject missing slugs before loading.tsx can stream an HTTP 200 response.
  const { slug } = await params
  if (!previews.some(product => product.slug === slug)) notFound()
  return children
}
