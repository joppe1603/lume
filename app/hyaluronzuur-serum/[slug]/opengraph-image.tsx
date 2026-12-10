import { guideBySlug } from '@/lib/seo-pages'
import { ogCard, ogSize } from '@/lib/og-card'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'MAUYI gids over hyaluronzuur'

export default function Image({ params }: { params: { slug: string } }) {
  const g = guideBySlug(params.slug)
  return ogCard('Hyaluronzuur-gids', g?.title ?? 'Hyaluronzuur', g?.accent ?? 'serum')
}
