import { competitorBySlug } from '@/lib/seo-pages'
import { ogCard, ogSize } from '@/lib/og-card'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Eerlijke vergelijking van hyaluronzuur-serums door MAUYI'

export default function Image({ params }: { params: { brand: string } }) {
  const c = competitorBySlug(params.brand)
  return ogCard('Eerlijk vergeleken', `${c?.brand ?? 'Serum'} ${c?.product ?? ''}`, 'of het Jelly Serum?')
}
