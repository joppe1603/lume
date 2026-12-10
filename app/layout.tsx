import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import SiteChrome from '@/components/SiteChrome'
import Providers from '@/components/Providers'
import CookieBanner from '@/components/CookieBanner'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
})

const BASE_URL = 'https://mauyi.nl'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'MAUYI — Jelly Serum',
    template: '%s | MAUYI',
  },
  description: 'MAUYI Jelly Serum en het journal over dagelijkse huidverzorging.',
  authors: [{ name: 'MAUYI B.V.', url: BASE_URL }],
  creator: 'MAUYI B.V.',
  publisher: 'MAUYI B.V.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: BASE_URL,
    siteName: 'MAUYI',
    title: 'MAUYI Jelly Serum',
    description: 'Een lichte gel met prebiotica en hyaluronzuur.',
    images: ['/jelly/hero.webp'],
  },
  twitter: {card:'summary_large_image',title:'MAUYI Jelly Serum',images:['/jelly/hero.webp']},
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MAUYI',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/logo.png`,
    width: 512,
    height: 512,
  },
  description: 'Dagelijkse huidverzorging en het MAUYI Journal.',
  foundingLocation: { '@type': 'Place', addressCountry: 'NL', addressLocality: 'Nederland' },
  knowsAbout: ['retinol', 'niacinamide', 'bakuchiol', 'gevoelige huid', 'huidbarrière', 'anti-aging skincare', 'parfumvrije huidverzorging'],
  contactPoint: { '@type': 'ContactPoint', email: 'hallo@mauyi.nl', contactType: 'customer service' },
  sameAs: ['https://www.instagram.com/mauyiskincare', 'https://www.tiktok.com/@mauyi'],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'MAUYI',
  url: BASE_URL,
  description: 'Dagelijkse huidverzorging en het MAUYI Journal.',
  inLanguage: 'nl-NL',
  publisher: {
    '@type': 'Organization',
    name: 'MAUYI',
    url: BASE_URL,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <SiteChrome />
        <Providers>
          {children}
        </Providers>
        <CookieBanner />
      </body>
    </html>
  )
}
