import type { MetadataRoute } from 'next'
import { directorySections, publishedArticleLinks } from '@/lib/site-directory'
import { SITE_URL } from '@/lib/site-metadata'

export const revalidate = 900

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = directorySections.flatMap(({ pages }) => pages.filter(page => page.index !== false).map(page => page.path))
  const articles = await publishedArticleLinks()
  return [
    ...[...paths, '/journal', '/sitemap'].map(path => ({ url: new URL(path, SITE_URL).href })),
    ...articles.map(post => ({
      url: `${SITE_URL}/journal/${encodeURIComponent(post.slug)}`,
      lastModified: post.lastModified,
    })),
  ]
}
