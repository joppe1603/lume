import { competitorBySlug } from '@/lib/seo-pages'
import { ogCard, ogSize } from '@/lib/og-card'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Productvergelijking door MAUYI'

export default function Image({ params }: { params: { brand: string } }) {
  const c = competitorBySlug(params.brand)
  return ogCard('Serums vergelijken', `${c?.brand ?? 'Serum'} ${c?.product ?? ''}`, 'of het Jelly Serum?')
}
