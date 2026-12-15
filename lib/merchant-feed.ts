import { jellyOffer, selectionPath, type JellyPack, type JellyExtras } from './jelly'
import { canOrder, type Offers } from './offer-state'
import { SITE_URL } from './site-metadata'

// Only selections with a matching photo of the complete set and a direct landing page.
// Neither catalogue designs nor optional items sold only with a serum are individual offers.
const listings: [string, JellyPack, JellyExtras][] = [
  ['MAU-JELLY-30', 'single', 'none'],
  ['MAU-JELLY-30-DUO', 'duo', 'none'],
  ['MAU-JELLY-30-TRIO', 'trio', 'none'],
  ['MAU-JELLY-ROUTINE', 'single', 'both'],
]

function xml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function merchantFeed(sales: boolean, offers: Offers) {
  const available = sales && canOrder(offers, 'single', 'none')
  const rows = listings.flatMap(([id, pack, extras]) => {
    if (!available || !canOrder(offers, pack, extras)) return []
    const { quantity, total, image, volume } = jellyOffer(pack, extras)
    const mixed = extras === 'both'
    const title = mixed
      ? 'MAUYI Ochtendset met Jelly Serum, Reinigingsmelk en Dagcrème'
      : 'MAUYI Jelly Serum ' + volume
    const description = mixed
      ? 'Jelly Serum van 30 ml met Reinigingsmelk van 190 ml en Dagcrème van 50 ml.'
      : 'Licht gezichtsserum met hyaluronzuur, glycerine en Sodium PCA. Bevat parfum. ' + volume + '.'
    const grouping = mixed
      ? '<g:is_bundle>yes</g:is_bundle>'
      : quantity > 1
        ? '<g:multipack>' + quantity + '</g:multipack>'
        : ''
    return [
      '<item><g:id>' +
        id +
        '</g:id><title>' +
        xml(title) +
        '</title><description>' +
        xml(description) +
        '</description>' +
        '<link>' +
        xml(SITE_URL + selectionPath(pack, extras)) +
        '</link><g:image_link>' +
        xml(SITE_URL + image) +
        '</g:image_link>' +
        '<g:brand>MAUYI</g:brand><g:price>' +
        total.toFixed(2) +
        ' EUR</g:price>' +
        grouping +
        '<g:availability>in_stock</g:availability><g:condition>new</g:condition>' +
        '<g:shipping><g:country>NL</g:country><g:price>0.00 EUR</g:price></g:shipping></item>',
    ]
  })
  return (
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">' +
    '<channel><title>MAUYI</title><link>' +
    SITE_URL +
    '</link><description>Gezichtsverzorging</description>' +
    rows.join('') +
    '</channel></rss>'
  )
}
