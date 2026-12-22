import type { Metadata } from 'next'

export const SITE_URL = 'https://mauyi.nl'
export const PRODUCT_IMAGE = '/collectie/ritueel.webp'

export function pageMetadata(path: string, title: string, description: string, image = PRODUCT_IMAGE, imageAlt?: string): Metadata {
  const url = new URL(path, SITE_URL).href
  const images = imageAlt ? [{ url: new URL(image, SITE_URL).href, alt: imageAlt }] : [image]
  const brandedTitle = /\bMAUYI\b/i.test(title) ? title : `${title} | MAUYI`

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', locale: 'nl_NL', siteName: 'MAUYI', url,
      title: brandedTitle, description, images,
    },
    twitter: { card: 'summary_large_image', title: brandedTitle, description, images },
  }
}

/** Same as pageMetadata, with the preview image taken from the route's own opengraph-image file. */
export function pageMetadataOwnImage(path: string, title: string, description: string): Metadata {
  return pageMetadata(path, title, description, `${path}/opengraph-image`)
}
