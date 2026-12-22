import { SITE_URL } from './site-metadata'
import { merchant } from './merchant'

// The label, the online shop and the seller have separate, stable identities.
export const brand = {
  '@type': 'Brand',
  '@id': SITE_URL + '/waarom-mauyi#merk',
  name: 'MAUYI',
  url: SITE_URL + '/waarom-mauyi',
}

export const seller = {
  '@type': 'Organization',
  '@id': SITE_URL + '/community#verkoper',
  name: merchant.trader,
  url: SITE_URL + '/community#verkoper',
}

export const shopId = SITE_URL + '/#organisatie'
export const websiteId = SITE_URL + '/#website'

export function brandPage(type: 'WebPage' | 'AboutPage' | 'ContactPage', path: string, name: string) {
  const page = SITE_URL + path
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': page + '#pagina',
    url: page,
    name,
    inLanguage: 'nl-NL',
    isPartOf: { '@id': websiteId },
    publisher: { '@id': shopId },
    about: brand,
    mainEntity: type === 'ContactPage' ? seller : type === 'AboutPage' ? brand : { '@id': shopId },
  }
}
