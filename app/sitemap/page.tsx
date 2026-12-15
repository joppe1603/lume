import Image from 'next/image'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { directorySections, publishedArticleLinks } from '@/lib/site-directory'
import { catalogueSections } from '@/lib/collectie/advies'
import { JELLY_URL } from '@/lib/jelly'
import { pageMetadata } from '@/lib/site-metadata'
import Directory from './Directory'
import './directory.css'

export const metadata = pageMetadata(
  '/sitemap',
  'Sitemap',
  'Vind een product, vergelijk routines per categorie of ga naar de klantenservice van MAUYI.',
)
export const revalidate = 900

export default async function SitemapPage() {
  const articles = await publishedArticleLinks()
  const groups = [
    ...directorySections,
    ...catalogueSections,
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
          <Link href={JELLY_URL} className="directory-product">
            <Image src="/jelly/flacon-en-doos.webp" alt="" width={100} height={108} sizes="84px" />
            <span>
              <strong>Jelly Serum</strong>
              <small>Bekijk het product</small>
            </span>
          </Link>
        </header>
        <Directory groups={groups} />
      </main>
    </Frame>
  )
}
