import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import { HUB_URL } from '@/lib/seo-pages'
import { HubPage } from '@/components/mauyi/SeoTemplates'

export const metadata = pageMetadata(HUB_URL,
  'Hyaluronzuur serum kiezen: 8 producten eerlijk vergeleken',
  'Welk hyaluronzuur serum past bij je? Waar je op let (vochtbinders, parfum, prijs per ml) en een eerlijke vergelijking van The Ordinary, CeraVe, La Roche-Posay, Vichy en meer.',
  '/jelly/textuur.webp')

export default async function Page() {
  return <HubPage sales={await jellySalesOpen()}/>
}
