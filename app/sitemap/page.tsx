import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { directorySections, publishedArticleLinks } from '@/lib/site-directory'
import { catalogueSections } from '@/lib/collectie/advies'
import { collectionPreview } from '@/lib/collectie'
import { pageMetadata } from '@/lib/site-metadata'
import Directory from './Directory'
import './directory.css'

export const metadata = pageMetadata(
  '/sitemap',
  'Sitemap van MAUYI · Productgidsen, routines en service',
  'Zoek op productnaam of onderwerp. Bekijk de productgidsen, vergelijk de stappen in je routine en vind informatie over bestellen en retourneren.',
  '/merk/kust.webp',
)
export const revalidate = 900

export default async function SitemapPage() {
  const articles = await publishedArticleLinks()
  const groups = [
    ...directorySections.slice(0, 2),
    ...catalogueSections,
    ...directorySections.slice(2),
    {
      title: 'MAUYI Journal',
      pages: [
        { path: '/journal', label: 'Alle gidsen in het Journal' },
        ...articles.map((post) => ({ path: '/journal/' + encodeURIComponent(post.slug), label: post.title })),
      ],
    },
  ]
  return (
    <Frame>
      <main className="ma-directory">
        <header className="directory-intro">
          <div>
            <h1>Alle pagina’s van MAUYI</h1>
            <p>Zoek een product, artikel of antwoord op je vraag.</p>
          </div>
          <Link href={collectionPreview ? '/keuzehulp' : '/shop'} className="action">
            {collectionPreview ? 'Help me kiezen' : 'Bekijk de collectie'}
          </Link>
        </header>
        <Directory groups={groups} />
      </main>
    </Frame>
  )
}
