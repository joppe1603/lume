import type { Metadata } from 'next'

export const SITE_URL = 'https://mauyi.nl'
export const PRODUCT_IMAGE = '/jelly/flacon-en-doos.webp'

export function pageMetadata(path: string, title: string, description: string, image = PRODUCT_IMAGE): Metadata {
  const url = new URL(path, SITE_URL).href
  const brandedTitle = /\bMAUYI\b/i.test(title) ? title : `${title} | MAUYI`

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', locale: 'nl_NL', siteName: 'MAUYI', url,
      title: brandedTitle, description, images: [image],
    },
    twitter: { card: 'summary_large_image', title: brandedTitle, description, images: [image] },
  }
}

/** Same as pageMetadata, with the preview image taken from the route's own opengraph-image file. */
export function pageMetadataOwnImage(path: string, title: string, description: string): Metadata {
  return pageMetadata(path, title, description, `${path}/opengraph-image`)
}
