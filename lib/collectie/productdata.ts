import { optionDetails } from './variantkenmerken'
import { brand, seller } from '@/lib/brand-identity'
import { unitPriceSchema } from '@/lib/eenheidsprijs'
import { dutchOfferPolicy } from '@/lib/offer-policy'
import { sellerSku, type LiveCatalog } from '@/lib/live-catalog'
import { SITE_URL } from '@/lib/site-metadata'
import { isInstalled, productUrl, type Product } from './index'
import { designFile } from './beeld'
import { studioViews } from './atelier'
import priceMap from './keuzeprijzen.json'

const registered: Record<string, { price: number; size: string }> = priceMap

export function productData(p: Product, sales: LiveCatalog, requested?: string) {
  const page = SITE_URL + productUrl(p)
  const options = p.options.filter((item) => !item.incomplete)
  const variants = options.flatMap(option => {
    const { id, label, swatch } = option
    if (!sales.ok) return []
    const sku = sellerSku(id)
    const price = sales.prices[id]
    const listing = sales.preview[id]
    if (!sku || !listing || !Number.isFinite(price) || price <= 0 ||
        registered[id]?.price !== price || listing.price !== price || registered[id].size !== listing.size) return []

    const url = options.length > 1 ? page + '?variant=' + encodeURIComponent(id) : page
    const image = studioViews(designFile(p, id), p.name).map((photo) => SITE_URL + photo.src)
    if (p.slug === 'reinigingsmelk')
      image.unshift(SITE_URL + '/jelly/reinigingsmelk.webp', SITE_URL + '/jelly/reinigingsmelk-achterzijde.webp')
    if (!image.length) return []

    const detail = options.length > 1
      ? [label, !label.startsWith(listing.size) && listing.size].filter(Boolean).join(' · ')
      : listing.size
    const name = ['MAUYI ' + p.name, detail].filter(Boolean).join(' · ')
    const { bottle, scent } = optionDetails(option)
    const color = swatch ? label : bottle
    const details = options.length > 1 ? [
      ...(scent ? [{ '@type': 'PropertyValue', name: 'Geur', value: scent }] : []),
      ...(bottle ? [{ '@type': 'PropertyValue', name: 'Verpakking', value: bottle }] : []),
    ] : []
    // Match the visible selection for this exact option. The three original pages
    // have separate label sections and do not render this excerpt.
    if (!isInstalled(p) && option.ingredients.length) {
      details.push({
        '@type': 'PropertyValue',
        name: p.group === 'huis' ? 'Geurstoffen (selectie)' : 'Ingrediënten (selectie)',
        value: option.ingredients.join(' · '),
      })
    }
    const product = {
      '@type': 'Product',
      '@id': url + '#product',
      url,
      sku,
      mpn: sku,
      name,
      description: name + '. ' + p.intro,
      image,
      brand,
      ...(options.length > 1 && { inProductGroupWithID: p.slug }),
      ...(listing.size && { size: listing.size }),
      ...(color && { color }),
      ...(details.length > 0 && { additionalProperty: details }),
      offers: {
        '@type': 'Offer',
        url,
        price,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller,
        ...dutchOfferPolicy,
        ...unitPriceSchema(price, listing.size),
      },
    }
    return [{ id, product }]
  })

  const selected = options.find((item) => item.id === requested)?.id
  const initialId = selected ?? variants[0]?.id ?? options.find((item) => registered[item.id])?.id ?? options[0]?.id
  const current = variants.find((variant) => variant.id === initialId)
  // A direct link to a design must never inherit an offer for a different variant.
  if (!current) return { initialId, schema: null }
  const variesBy: string[] = []
  if (variants.every(({ product }) => product.color) && new Set(variants.map(({ product }) => product.color)).size > 1)
    variesBy.push('https://schema.org/color')
  if (new Set(variants.map(({ product }) => product.size)).size > 1) variesBy.push('https://schema.org/size')
  if (variants.length === 1) {
    return { initialId, schema: { '@context': 'https://schema.org', ...current.product } }
  }
  return {
    initialId,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProductGroup',
      '@id': page + '#productgroep',
      productGroupID: p.slug,
      name: 'MAUYI ' + p.name,
      url: page,
      description: p.intro,
      brand,
      // Google lists color and size as supported axes. Scent stays on the
      // individual Product as a PropertyValue, never a fictional color.
      ...(variesBy.length > 0 && { variesBy }),
      hasVariant: [current, ...variants.filter((variant) => variant !== current)].map(({ product }) => product),
    },
  }
}
