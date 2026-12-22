import { optionDetails } from './collectie/variantkenmerken'
import { packageMeasure } from '@/lib/eenheidsprijs'
import { jellyOffer, selectionPath, type JellyPack, type JellyExtras } from './jelly'
import { canOrder, type Offers } from './offer-state'
import { SITE_URL } from './site-metadata'
import { type LiveCatalog, sellerSku } from './live-catalog'
import { products, productUrl, groups, type Product, type Choice } from './collectie'
import { designFile } from './collectie/beeld'
import { campaignViews } from './collectie/campaign'
import { studioViews } from './collectie/atelier'

// Keep the existing IDs stable. These four combinations have a dedicated
// landing selection, a photo of what is ordered, and an availability check.
const listings: [string, JellyPack, JellyExtras][] = [
  ['MAU-JELLY-30', 'single', 'none'],
  ['MAU-JELLY-30-DUO', 'duo', 'none'],
  ['MAU-JELLY-30-TRIO', 'trio', 'none'],
  ['MAU-JELLY-ROUTINE', 'single', 'both'],
]
const jellyKey = 'bioactive-prebiotics-jelly-serum'

function xml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
function field(key: string, value: string) {
  return '<g:' + key + '>' + xml(value) + '</g:' + key + '>'
}
function copy(key: 'title' | 'description', value: string) {
  const name = 'g:structured_' + key
  return (
    '<' +
    name +
    '>' +
    field('digital_source_type', 'trained_algorithmic_media') +
    field('content', value) +
    '</' +
    name +
    '>'
  )
}
// Keep variants identifiable and only mention ingredients listed for this exact option.
const shoppingNames: Partial<Record<string, readonly [ingredient: string, title: string]>> = {
  'glow-face-wash': ['Melkzuur', 'Glow Face Wash met melkzuur'],
  'hydraterende-toner': ['Natriumhyaluronaat', 'Hydraterende toner met hyaluronzuur'],
  'zuiverende-toner': ['Salicylzuur', 'Zuiverende toner met salicylzuur'],
  peptidenserum: ['Natriumhyaluronaat', 'Peptidenserum met hyaluronzuur'],
  'glow-serum': ['Natriumhyaluronaat', 'Glow Serum met hyaluronzuur'],
  'hyaluron-gel': ['Natriumhyaluronaat', 'Gel met hyaluronzuur voor het gezicht'],
  'hydraterend-serum': ['Natriumhyaluronaat', 'Hydraterend serum met hyaluronzuur'],
  'lichte-gezichtscreme': ['Zink PCA', 'Lichte gezichtscrème met zink PCA'],
  'gezichtscreme-zonder-parfum': ['Natriumhyaluronaat', 'Parfumvrije dagcrème met hyaluronzuur'],
  'lichte-dagcreme': ['Squalaan', 'Lichte dagcrème met squalaan'],
  'oogcreme-peptiden': ['Tocoferol', 'Oogcrème met peptiden en vitamine E'],
  'hydrogel-oogpatches': ['Niacinamide', 'Hydrogel oogpatches met niacinamide'],
  'frisse-oogpatches': ['Panthenol', 'Verfrissende oogpatches met panthenol'],
  kleimasker: ['Kaolien', 'Kleimasker voor het gezicht met kaolien'],
  'aha-peeling': ['Melkzuur', 'AHA-peeling voor het gezicht met melkzuur'],
  krullenshampoo: ['Aloëverasap', 'Krullenshampoo met aloë vera'],
  krullenmist: ['Aloëverasap', 'Krullenmist met aloë vera'],
  'keratine-shampoo': ['Cafeïne', 'Keratineshampoo met cafeïne'],
  'keratine-conditioner': ['Cafeïne', 'Keratineconditioner met cafeïne'],
  'citrus-conditioner': ['Panthenol', 'Citrusconditioner met panthenol'],
  'leave-in-conditioner': ['Inuline', 'Leave-in conditioner met inuline'],
  lichaamsserum: ['Natriumhyaluronaat', 'Silk Skin lichaamsserum met hyaluronzuur'],
  handcreme: ['Natriumhyaluronaat', 'Silk Skin handcrème met hyaluronzuur'],
  'foundation-peptiden': ['Natriumhyaluronaat', 'Foundation met peptiden en hyaluronzuur'],
}

function shoppingTitle(product: Product, option: Choice, name: string, size: string) {
  const match = shoppingNames[product.slug]
  const [base, ...details] = name.split(' · ')
  const heading = match && option.ingredients.includes(match[0]) ? match[1] : base
  if (size && !name.includes(size)) details.push(size)
  return 'MAUYI ' + [heading, ...details].join(' · ')
}

function unitFields(size: string) {
  const m = packageMeasure(size)
  if (!m) return ''
  return field('unit_pricing_measure', m.amount + ' ' + m.unit) +
    field('unit_pricing_base_measure', m.base + ' ' + m.unit)
}
function optionField(name: string, value: string) {
  return '<g:variant_option>' + field('name', name) + field('value', value) + '</g:variant_option>'
}
function attributes(p: Product, o: Choice, size: string) {
  if (p.options.filter((v) => !v.incomplete).length < 2) return ''
  const group = field('item_group_id', p.slug) + field('item_group_title', 'MAUYI ' + p.name)
  if (o.swatch) return group + field('color', o.label) + optionField('color', o.label)
  // Scents and bottle finishes are different dimensions. A fragrance is
  // never encoded as the colour of the cosmetic.
  const { bottle, scent } = optionDetails(o)
  const sized = new Set(p.options.filter((v) => !v.incomplete).map((v) => v.size)).size > 1
  const names = /^(bruisballen-trio|forest-badset)$/.test(p.slug)
  return (
    group +
    (sized ? field('size', size) + optionField('size', size) : '') +
    (bottle ? optionField('Verpakking', bottle) : '') +
    (scent ? optionField(names ? 'Uitvoering' : 'Geur', scent) : '')
  )
}

export function packPhotos(p: Product, o: Choice) {
  if (o.incomplete || !sellerSku(o.id)) return []
  return studioViews(designFile(p, o.id), p.name).map((view) => view.src)
}

function row(
  id: string,
  name: string,
  description: string,
  href: string,
  images: string[],
  price: number,
  type: string,
  details = '',
) {
  if (!images.length || !Number.isFinite(price) || price <= 0) return ''
  const [main, ...rest] = images
  return (
    '<item>' +
    field('id', id) +
    copy('title', name) +
    copy('description', description) +
    '<link>' +
    xml(SITE_URL + href) +
    '</link>' +
    field('image_link', SITE_URL + main) +
    rest.map((src) => field('additional_image_link', SITE_URL + src)).join('') +
    field('brand', 'MAUYI') +
    // MAUYI store-brand part numbers are the existing SKU. Merchant-made
    // Jelly multipacks and the routine set use the main product's MPN.
    field('mpn', id.startsWith('MAU-JELLY-') ? 'MAU-JELLY-30' : id) +
    field('excluded_destination', 'Shopping_ads') +
    field('product_type', type) +
    field('price', price.toFixed(2) + ' EUR') +
    details +
    field('availability', 'in_stock') +
    field('condition', 'new') +
    '<g:shipping><g:country>NL</g:country><g:price>0.00 EUR</g:price></g:shipping></item>'
  )
}

export function merchantFeed(sales: boolean, offers: Offers, catalog: LiveCatalog) {
  const available = sales && catalog.ok && canOrder(offers, 'single', 'none')
  const rows = listings.flatMap(([id, pack, extras]) => {
    if (
      !available ||
      !canOrder(offers, pack, extras) ||
      catalog.prices[jellyKey] !== jellyOffer('single', 'none').total
    )
      return []
    const { quantity, total, image, volume } = jellyOffer(pack, extras)
    const mixed = extras === 'both'
    const title = mixed
      ? 'MAUYI Ochtendset met Jelly Serum, Reinigingsmelk en Dagcrème'
      : 'MAUYI Jelly Serum ' + volume
    const description = mixed
      ? 'Jelly Serum van 30 ml met Reinigingsmelk van 190 ml en Dagcrème van 50 ml.'
      : 'Licht gezichtsserum met hyaluronzuur, glycerine en Sodium PCA. Bevat parfum. ' + volume + '.'
    const grouping = mixed
      ? field('is_bundle', 'yes')
      : quantity > 1
        ? field('multipack', String(quantity))
        : ''
    return [
      row(
        id,
        title,
        description,
        selectionPath(pack, extras),
        [image],
        total,
        'Gezichtsverzorging > Serums',
        grouping + (mixed ? '' : unitFields(volume)),
      ),
    ]
  })
  if (available)
    for (const product of products) {
      if (product.slug === 'jelly-serum') continue
      for (const opt of product.options) {
        const id = sellerSku(opt.id)
        const current = catalog.preview[opt.id]
        const price = catalog.prices[opt.id]
        if (!id || !current || !price || price !== current.price || opt.incomplete) continue
        const { name, size } = current
        const title = opt.id === 'retinol-alternative-serum'
          ? 'MAUYI Serum met retinolalternatief · Bidens pilosa en hyaluronzuur · ' + size
          : opt.id === 'natural-retinol-alternative-oil-serum'
            ? 'MAUYI Olieserum met bakuchiol en rozenbottelolie · ' + size
            : shoppingTitle(product, opt, name, size)
        const target =
          productUrl(product) + (product.options.length > 1 ? '?variant=' + encodeURIComponent(opt.id) : '')
        const category =
          (groups.find((g) => g.slug === product.group)?.title || product.group) + ' > ' + product.section
        const multipack =
          product.group === 'minis' && /^5 × \d+ ml$/.test(size) ? field('multipack', '5') : ''
        rows.push(
          row(
            id,
            title,
            title + '. ' + product.intro,
            target,
            packPhotos(product, opt),
            price,
            category,
            attributes(product, opt, size) + multipack + unitFields(size),
          ),
        )
      }
    }
  return (
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">' +
    '<channel><title>MAUYI</title><link>' +
    SITE_URL +
    '</link>' +
    '<description>MAUYI verzorging, make-up en geuren voor thuis</description>' +
    rows.join('') +
    '</channel></rss>'
  )
}

// Only original labelled pack photographs. No design proofs or concept images.
export function productImageSitemap() {
  const urls = products.flatMap((p) => {
    // Match the exact option shown by the gallery. Shopping retains its pack-only feed.
    const images = Array.from(new Set(p.options.flatMap((o) => {
      const pack = packPhotos(p, o)
      if (!pack.length) return []
      const scenes = campaignViews(designFile(p, o.id), p.name, false)
      return [...pack, ...scenes.map(scene => scene.src)]
    })))
    if (!images.length) return []
    return [
      '<url><loc>' +
        xml(SITE_URL + productUrl(p)) +
        '</loc>' +
        images
          .map((src) => '<image:image><image:loc>' + xml(SITE_URL + src) + '</image:loc></image:image>')
          .join('') +
        '</url>',
    ]
  })
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    urls.join('\n') +
    '\n</urlset>'
  )
}
