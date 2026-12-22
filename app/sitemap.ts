import { choiceQuestions } from '@/lib/collectie/keuzevragen'
import { catalogueSections } from '@/lib/collectie/advies'
import { productUrl } from '@/lib/collectie'
import { shelves, collectionDecember, selectionFor } from '@/lib/collectie/themas'
import type { MetadataRoute } from 'next'
import { directorySections, publishedArticleLinks } from '@/lib/site-directory'
import { SITE_URL } from '@/lib/site-metadata'

export const revalidate = 900

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = directorySections.flatMap(({ pages }) =>
    pages.filter((page) => page.index !== false).map((page) => page.path),
  )
  const catalogPaths = catalogueSections.flatMap(({ pages }) => pages.map((page) => page.path))
  const articles = await publishedArticleLinks()
  // A fixed publishing date for the revised cards, category links and comparisons.
  // Keep the Journal's editorial dates, and never advance dates during a rebuild.
  const updated = new Set([
    '/', '/shop', '/sitemap', '/journal', '/keuzehulp', '/hyaluronzuur-serum', '/alternatives',
    ...shelves.map(s => s.path),
    ...paths.filter(p => p.startsWith('/shop/')),
    ...catalogPaths,
    '/science', '/ingredients', '/routine', '/serumtest',
    ...paths.filter(p => p.startsWith('/alternatives/') || p.startsWith('/hyaluronzuur-serum/')),
    '/faq', '/press', '/philosophy', '/retourbeleid', '/waarom-mauyi', '/routine/ochtend', '/routine/serum-of-olie',
  ])
  const extraComparisons = shelves.flatMap(s => s.items.filter(p => selectionFor(p) !== s).map(productUrl))
  const revised = new Set([
    ...extraComparisons, ...collectionDecember, '/shop/minis', '/routine/toilettas', '/routine/cadeau',
    '/ingredients', '/shop/gezicht/serums', '/hyaluronzuur-serum/onder-make-up', '/hyaluronzuur-serum',
    '/shop/gezicht/toners', '/shop/gezicht/gezichtscremes', '/shop/lichaam/bodycreme-en-olie',
    '/routine/duos', '/routine', '/shop', '/journal', '/sitemap',
    '/shop/gezicht', '/shop/haar', '/shop/make-up', '/shop/lichaam',
  ])
  const december22 = new Set([
    ...Object.keys(choiceQuestions).map(slug => `/products/${slug}`),
    '/', '/waarom-mauyi', '/faq', '/products/ceramiden-nachtcreme', '/hyaluronzuur-serum',
    '/shop/gezicht', '/shop/haar', '/shop/lichaam', '/shop/make-up', '/shop/minis',
    '/journal', '/sitemap', '/shop/gezicht/retinol-alternatieven', '/products/retinol-alternatief-serum',
    '/products/olieserum-retinol-alternatief', '/products/retinol-alternatief-creme',
    '/alternatives/paulas-choice', '/hyaluronzuur-serum/ochtend-of-avond',
  ])
  return [
    ...Array.from(new Set([...paths, ...catalogPaths, '/journal', '/sitemap'])).map((path) => ({
      url: new URL(path, SITE_URL).href,
      ...(december22.has(path) ? { lastModified: '2026-12-22' } : (updated.has(path) || revised.has(path)) && { lastModified: revised.has(path) ? '2026-12-20' : '2026-12-19' }),
    })),
    ...articles.map((post) => ({
      url: `${SITE_URL}/journal/${encodeURIComponent(post.slug)}`,
      lastModified: post.lastModified,
    })),
  ]
}
