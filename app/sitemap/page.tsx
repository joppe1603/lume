import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { directorySections, publishedArticleLinks } from '@/lib/site-directory'
import { pageMetadata } from '@/lib/site-metadata'

export const metadata = pageMetadata('/sitemap', 'Sitemap', 'Vind het Jelly Serum, uitleg over de formule en routine, alle artikelen uit het MAUYI Journal en onze klantenservice.')
export const revalidate = 900

const linkStyle = 'block border-b border-stone-300 py-3 text-sm text-stone-800 underline-offset-4 hover:underline focus-visible:underline'

export default async function SitemapPage() {
  const articles = await publishedArticleLinks()
  return <Frame><main className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-10 lg:pt-16">
    <header className="border-b border-stone-300 pb-8">
      <h1 className="font-serif text-5xl leading-tight sm:text-7xl">Sitemap</h1>
      <p className="mt-3 max-w-xl text-stone-700">Zoek je een product, een artikel of hulp bij een bestelling?</p>
    </header>
    <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {directorySections.map(group => <section key={group.title}>
        <h2 className="font-serif text-3xl">{group.title}</h2>
        <ul className="mt-3">{group.pages.map(page => <li key={page.path}><Link className={linkStyle} href={page.path}>{page.label}</Link></li>)}</ul>
      </section>)}
    </div>
    <section className="mt-16">
      <h2 className="font-serif text-4xl">MAUYI Journal</h2>
      <Link href="/journal" className="mt-2 inline-block py-2 text-sm underline underline-offset-4">Blader door het Journal</Link>
      <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">{articles.map(post => <li key={post.slug}><Link className={linkStyle} href={`/journal/${encodeURIComponent(post.slug)}`}>{post.title}</Link></li>)}</ul>
    </section>
  </main></Frame>
}
