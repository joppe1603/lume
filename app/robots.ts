import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/site-metadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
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
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
