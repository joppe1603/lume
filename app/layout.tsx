import { brand, seller, shopId } from '@/lib/brand-identity'
import { merchant } from '@/lib/merchant'
import { dutchOfferPolicy } from '@/lib/offer-policy'
import type { Metadata } from 'next'
import { DM_Sans, Instrument_Serif } from 'next/font/google'
import { SITE_URL as BASE_URL } from '@/lib/site-metadata'
import './globals.css'
import '@/components/mauyi/shell.css'
import '@/components/mauyi/mauyi.css'
import '@/components/jelly/forms.css'
import Providers from '@/components/Providers'
import CookieBanner from '@/components/CookieBanner'

const sans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const display = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: '400',
})

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'MAUYI | Dagelijkse verzorging',
    template: '%s | MAUYI',
  },
  description:
    'Ontdek verzorging van MAUYI. Bekijk de collectie en kies de stappen die bij jouw routine passen.',
  authors: [{ name: 'MAUYI', url: BASE_URL }],
  creator: 'MAUYI',
  publisher: 'MAUYI',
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
    siteName: 'MAUYI',
    title: 'MAUYI | Voor huid en haar',
    description: 'Bekijk huidverzorging, haarverzorging, make-up en cadeaus van MAUYI.',
    images: ['/merk/kust.webp'],
  },
  twitter: { card: 'summary_large_image', images: ['/merk/kust.webp'] },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'OnlineStore',
  '@id': shopId,
  parentOrganization: seller,
  brand,
  areaServed: { '@type': 'Country', name: 'Nederland' },
  hasMerchantReturnPolicy: dutchOfferPolicy.hasMerchantReturnPolicy,
  name: 'MAUYI',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/logo.png`,
    width: 512,
    height: 512,
  },
  description: 'Gezichtsverzorging, haarverzorging, lichaamsverzorging, make-up en cadeaus van MAUYI.',
  knowsAbout: ['huidverzorging','haarverzorging','make-up','lichaamsverzorging'],
  contactPoint: { '@type': 'ContactPoint', email: merchant.contact, contactType: 'customer service', url: BASE_URL + '/community', availableLanguage: 'nl' },
  sameAs: ['https://www.instagram.com/mauyiskincare/'],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': BASE_URL + '/#website',
  name: 'MAUYI',
  url: BASE_URL,
  description: 'Verzorging voor huid en haar, make-up en het MAUYI Journal.',
  inLanguage: 'nl-NL',
  publisher: {
    '@type': 'Organization',
    '@id': BASE_URL + '/#organisatie',
    name: 'MAUYI',
    url: BASE_URL,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${sans.variable} ${display.variable}`}>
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
      <body className={`${sans.className} antialiased`}>
        <Providers>{children}</Providers>
        <CookieBanner />
      </body>
    </html>
  )
}
