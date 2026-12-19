import { pageMetadata } from '@/lib/site-metadata'
import { HUB_URL } from '@/lib/seo-pages'
import { HubPage } from '@/components/mauyi/SeoTemplates'

export const metadata = pageMetadata(
  HUB_URL,
  'Serum met hyaluronzuur kiezen? Vergelijk 10 producten',
  'Vergelijk tien producten met hyaluronzuur op ingrediënten, geur en textuur. Filter op parfumvrije producten en bereken de prijs per ml.',
  '/editorial-texture.jpg',
)

export default function Page() {
  return <HubPage />
}
