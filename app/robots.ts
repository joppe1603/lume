import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/site-metadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        // The product picker needs this exact public read-only URL when rendered.
        allow: ['/', '/api/collection$', '/api/pack/', '/kassa/wp-content/uploads/mauyi-stories-19/*.webp$'],
        disallow: [
          '/admin',
          '/api/',
          '/kassa',
          '/checkout',
          '/orders/',
          '/order-confirmed',
          '/thanks',
          '/unsubscribe',
          '/jelly/afmelden',
        ],
      },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/product-images.xml`],
  }
}
