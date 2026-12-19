import { campaignViews } from '@/lib/collectie/campaign'
import { packPhoto } from '@/lib/product-photo'

// Existing links in WooCommerce and third-party caches remain available.
export async function GET(_: Request, { params }: { params: { key: string; side: string } }) {
  const { key, side } = params
  const photo = await packPhoto(key, side)
  if (photo.status !== 503) return photo
  // A retired concept can show different packaging and quantities.
  // Never serve it in place of a confirmed supplier photo.
  const [backup] = campaignViews('/ontwerpen/' + key + '.webp', '')
  if (backup?.title === 'Campagne')
    return Response.redirect('https://mauyi.nl' + backup.src, 302)
  return photo
}
