import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import { HUB_URL } from '@/lib/seo-pages'
import { HubPage } from '@/components/mauyi/SeoTemplates'

export const metadata = pageMetadata(
  HUB_URL,
  'Serum met hyaluronzuur kiezen? Vergelijk 8 producten',
  'Vergelijk acht producten met hyaluronzuur op ingrediënten, geur en textuur. Filter op parfumvrije producten en bereken de prijs per ml.',
  '/jelly/druppel.webp',
)

export default async function Page() {
  return <HubPage sales={await jellySalesOpen()} />
}
