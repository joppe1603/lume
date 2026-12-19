import { createClient } from '@supabase/supabase-js'
import { Frame } from '@/components/jelly/Store'
import JournalPageContent, { type JournalListing } from '@/components/JournalPageContent'
import { getAllPosts } from '@/lib/journal'
import { pageMetadata, SITE_URL } from '@/lib/site-metadata'

export const revalidate = 60
export const metadata = pageMetadata(
  '/journal',
  'Huidverzorging en ingrediënten uitgelegd in het Journal',
  'Zoek in de gidsen over hyaluronzuur, de huidbarrière en de volgorde van je ochtend- en avondroutine.',
  '/jelly/plank.webp',
)

async function getPublishedPosts(): Promise<JournalListing[]> {
  const posts = getAllPosts()
    .slice()
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.dateISO.localeCompare(a.dateISO))
    .map(({ slug, title, excerpt, category, readTime, image }) => ({
      slug,
      title,
      excerpt,
      category,
      readTime,
      image,
    }))
  const existing = new Set(posts.map((post) => post.slug))
  try {
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
    const { data } = await client
      .from('journal_posts')
      .select('slug, title, excerpt, category, read_time, image_url')
      .eq('cms_status', 'published')
      .order('published_at', { ascending: false })
      .abortSignal(AbortSignal.timeout(4500))
    for (const row of data ?? []) {
      if (existing.has(row.slug)) continue
      posts.push({
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt ?? '',
        category: /^ingredi/i.test(row.category) ? 'Ingrediënten' : row.category || 'Huidverzorging',
        readTime: row.read_time,
        image: row.image_url ?? '/editorial-skin.jpg',
      })
      existing.add(row.slug)
    }
  } catch {
    // The local editorial archive remains available when the CMS cannot be reached.
  }
  return posts
}

export default async function JournalPage() {
  const posts = await getPublishedPosts()
  const directory = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': SITE_URL + '/journal#collectie',
    url: SITE_URL + '/journal',
    name: 'MAUYI Journal',
    inLanguage: 'nl-NL',
    isPartOf: { '@id': SITE_URL + '/#website' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: posts.length,
      itemListElement: posts.map(({ slug, title }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: title,
        url: SITE_URL + '/journal/' + encodeURIComponent(slug),
      })),
    },
  }
  return (
    <Frame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(directory).replace(/</g, '\\u003c') }}
      />
      <JournalPageContent posts={posts} />
    </Frame>
  )
}
