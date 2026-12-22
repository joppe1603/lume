import { departments, groupUrl, guideList, guideUrl, collectionPreview } from '@/lib/collectie'
import { createClient } from '@supabase/supabase-js'
import { shelves } from '@/lib/collectie/themas'
import { getAllPosts } from '@/lib/journal'
import { HUB_URL, competitors, guides } from '@/lib/seo-pages'

type DirectoryPage = { path: string; label: string; keywords?: string; index?: false }

export const directorySections: { title: string; pages: DirectoryPage[] }[] = [
  {
    title: 'Collectie',
    pages: [
      { label: 'Alle categorieën', path: '/shop' },
      ...(collectionPreview ? [{ label: 'Keuzehulp voor de hele collectie', path: '/keuzehulp' }] : []),
      ...departments.map((g) => ({
        label: g.title,
        path: groupUrl(g),
      })),
    ],
  },
  { title: 'Producten vergelijken', pages: shelves.map(s => ({ label: s.heading, path: s.path })) },
  { title: 'Keuzehulpen', pages: guideList.map((g) => ({ label: g.title, path: guideUrl(g) })) },
  {
    title: 'Gebruik en ingrediënten',
    pages: [
      { path: '/routine', label: 'Routines voor huid, haar en make-up' },
      ...(collectionPreview ? [{ path: '/routine/duos', label: 'Verzorgingsduo’s voor gezicht, haar en lichaam' }] : []),
      { path: '/ingredients', label: 'Ingrediënten en je etiket lezen' },
      { path: '/science', label: 'Formules en texturen vergelijken' },
      { path: '/alternatives', label: 'Hyaluronzuur per merk vergelijken', keywords: 'serums boosters alternatieven' },
      { path: '/serumtest', label: 'Kies je gezichtsserum' },
    ],
  },
  {
    title: 'Hyaluronzuur',
    pages: [
      { path: HUB_URL, label: 'Een serum met hyaluronzuur kiezen' },
      ...guides.map((g) => ({ path: `${HUB_URL}/${g.slug}`, label: `${g.title} ${g.accent}` })),
    ],
  },
  {
    title: 'Serums vergelijken',
    pages: competitors.map((c) => ({
      path: `/alternatives/${c.slug}`,
      label: `${c.brand} ${c.product} · Vergelijk met MAUYI`,
      keywords: [
        'alternatief alternatieven vergelijken hyaluronzuur',
        c.type,
        c.fragrance === 'Parfumvrij' ? 'zonder parfum' : c.fragrance,
        c.slug === 'paulas-choice' ? 'www.paulaschoice.nl' : '',
      ].join(' '),
    })),
  },
  {
    title: 'Over MAUYI',
    pages: [
      { path: '/', label: 'Home' },
      { path: '/waarom-mauyi', label: 'Het verhaal van MAUYI' },
      { path: '/philosophy', label: 'Onze filosofie' },
      { path: '/press', label: 'Pers en beeldmateriaal' },
    ],
  },
  {
    title: 'Service',
    pages: [
      { path: '/faq', label: 'Veelgestelde vragen' },
      { path: '/community', label: 'Contact' },
      { path: '/retourbeleid', label: 'Verzending en retourneren' },
      { path: '/herroepen', label: 'Aankoop herroepen', index: false },
      { path: '/privacy', label: 'Privacybeleid', index: false },
      { path: '/voorwaarden', label: 'Algemene voorwaarden', index: false },
    ],
  },
]

type ArticleLink = { slug: string; title: string; lastModified?: string }

export async function publishedArticleLinks(): Promise<ArticleLink[]> {
  // The article route renders a local entry first when a CMS slug also exists locally.
  const bySlug = new Map<string, ArticleLink>(
    getAllPosts().map((post) => [
      post.slug,
      { slug: post.slug, title: post.title, lastModified: post.updatedISO ?? post.dateISO },
    ]),
  )
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (url && key) {
    const client = createClient(url, key)
    const batchSize = 1000
    for (let start = 0; ; start += batchSize) {
      const { data, error } = await client
        .from('journal_posts')
        .select('slug, title')
        .eq('cms_status', 'published')
        .order('slug')
        .range(start, start + batchSize - 1)
        .abortSignal(AbortSignal.timeout(4500))
      if (error || !data) break
      for (const post of data) {
        if (post.slug && post.title && !bySlug.has(post.slug)) bySlug.set(post.slug, post)
      }
      if (data.length < batchSize) break
    }
  }
  return Array.from(bySlug.values()).sort((a, b) => a.title.localeCompare(b.title, 'nl'))
}
