import type { Metadata } from 'next'
import Link from 'next/link'
import { unified } from 'unified'
import parse from 'rehype-parse'
import sanitize, { defaultSchema } from 'rehype-sanitize'
import stringify from 'rehype-stringify'
import JournalArticle from '@/components/JournalArticle'
import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'


import { getPost, getAllPosts } from '@/lib/journal'
import type { Section, FaqItem, ComparisonLink } from '@/lib/journal'

const BASE_URL = 'https://mauyi.nl'

// Dynamic posts from Supabase are rendered on-demand (not pre-built)
export const dynamicParams = true
export const revalidate = 60

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

type DynamicPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  read_time: string
  published_at: string
  image_url: string | null
  image_alt: string | null
  meta_title: string | null
  meta_description: string | null
  html: string
}

function sanitizeHtml(html: string): string {
  // Fix double-quoted hrefs: href=""/path"" → href="/path"
  let result = html.replace(/href=""([^"]*?)""/g, 'href="$1"')

  // Transform FAQ section: detect h2 or h3 heading with "vragen" or "faq", then
  // wrap each subsequent h3/h4+p pair in a styled card div
  result = result.replace(
    /(<h[23]>[^<]*(?:vragen|faq)[^<]*<\/h[23]>)([\s\S]*)$/i,
    (_, heading, faqBody) => {
      const cards = faqBody.replace(
        /\s*<h[34]>([\s\S]*?)<\/h[34]>\s*<p>([\s\S]*?)<\/p>/gi,
        '\n<div class="faq-card"><p class="faq-q">$1</p><p class="faq-a">$2</p></div>'
      )
      return heading + '\n<div class="faq-cards">' + cards + '\n</div>'
    }
  )

  return String(unified().use(parse, {fragment:true}).use(sanitize, {
    ...defaultSchema,
    attributes: {
      ...defaultSchema.attributes,
      div: [['className','faq-cards','faq-card']],
      p: [['className','faq-q','faq-a']],
    },
  }).use(stringify).processSync(result))

}

async function getDynamicPost(slug: string): Promise<DynamicPost | null> {
  try {
    const client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    const { data } = await client
      .from('journal_posts')
      .select('*')
      .eq('slug', slug)
      .eq('cms_status', 'published')
      .abortSignal(AbortSignal.timeout(4500))
      .single()
    return data ?? null
  } catch {
    return null
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)

  if (post) {
    return {
      title: post.seo.title.replace(/ \| MAUYI Journal$/, ''),
      description: post.seo.description,
      alternates: { canonical: `${BASE_URL}/journal/${slug}` },
      openGraph: {
        title: post.seo.title.replace(/ \| MAUYI Journal$/, ''),
        description: post.seo.description,
        url: `${BASE_URL}/journal/${slug}`,
        type: 'article',
        publishedTime: post.dateISO,
        modifiedTime: post.updatedISO ?? post.dateISO,
        authors: ['MAUYI'],
        images: [{ url: `${BASE_URL}${post.image}`, width: 1200, alt: post.title }],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.seo.title.replace(/ \| MAUYI Journal$/, ''),
        description: post.seo.description,
        images: [`${BASE_URL}${post.image}`],
      },
    }
  }

  const dyn = await getDynamicPost(slug)
  if (!dyn) return {}
  const title = dyn.meta_title ?? dyn.title
  const description = dyn.meta_description ?? dyn.excerpt
  const image = dyn.image_url ?? `${BASE_URL}/editorial-skin.jpg`
  return {
    title,
    description,
    alternates: { canonical: `${BASE_URL}/journal/${slug}` },
    openGraph: {
      title, description,
      url: `${BASE_URL}/journal/${slug}`,
      type: 'article',
      publishedTime: dyn.published_at,
      authors: ['MAUYI'],
      images: [{ url: image, width: 1344, height: 768, alt: dyn.image_alt ?? dyn.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

function renderSection(section: Section, i: number) {
  switch (section.type) {
    case 'h2':
      return (
        <h2 key={i} id={'sectie-'+i} className="text-[22px] font-semibold text-[#1A1A1A] mt-10 mb-4 leading-snug">
          {section.content as string}
        </h2>
      )
    case 'h3':
      return (
        <h3 key={i} className="text-[18px] font-semibold text-[#1A1A1A] mt-7 mb-3 leading-snug">
          {section.content as string}
        </h3>
      )
    case 'p':
      return (
        <p key={i} className="text-[15px] text-[#4A4540] leading-[1.85] mb-0">
          {section.content as string}
        </p>
      )
    case 'ul':
      return (
        <ul key={i} className="mt-1 mb-0 space-y-2.5 list-none pl-0">
          {(section.content as string[]).map((item, j) => (
            <li key={j} className="flex gap-3 text-[15px] text-[#4A4540] leading-relaxed">
              <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'callout':
      return (
        <div key={i} className="my-2 bg-[#FAF8F5] border-l-[3px] border-[#C9A96E] px-5 py-4 rounded-r-xl">
          <p className="text-[14px] text-[#5C5754] leading-relaxed italic font-light">
            {section.content as string}
          </p>
        </div>
      )
    case 'comparison': {
      const cl = section.content as ComparisonLink
      return (
        <div key={i} className="my-6 border border-stone-100 rounded-2xl px-5 py-4 flex items-start justify-between gap-4">
          <p className="text-[14px] text-[#5C5754] font-light leading-relaxed">{cl.text}</p>
          <Link
            href={cl.href}
            className="shrink-0 text-[13px] font-semibold text-[#C9A96E] hover:underline underline-offset-2 whitespace-nowrap"
          >
            {cl.label} →
          </Link>
        </div>
      )
    }
    case 'faq':
      return (
        <div key={i} className="mt-10 mb-2">
          <h2 id={'sectie-'+i} className="text-[22px] font-semibold text-[#1A1A1A] mb-6 leading-snug">Veelgestelde vragen</h2>
          <div className="space-y-4">
            {(section.content as FaqItem[]).map((item, j) => (
              <div key={j} className="bg-white rounded-xl border border-stone-100 px-5 py-4">
                <p className="text-[15px] font-semibold text-[#1A1A1A] mb-2">{item.q}</p>
                <p className="text-[14px] text-[#5C5754] leading-relaxed font-light">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      )
    default:
      return null
  }
}

function getRelatedPosts(currentSlug: string, currentCategory: string) {
  const all = getAllPosts()
  // Same category first, then others, exclude current
  const sameCategory = all.filter((p) => p.slug !== currentSlug && p.category === currentCategory)
  const others = all.filter((p) => p.slug !== currentSlug && p.category !== currentCategory)
  return [...sameCategory, ...others].slice(0, 3)
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, '').trim()
}

function extractFaqItems(html: string): Array<{ q: string; a: string }> {
  const faqMatch = html.match(/<h2>[^<]*(?:vragen|faq)[^<]*<\/h2>([\s\S]*)$/i)
  if (!faqMatch) return []
  const items: Array<{ q: string; a: string }> = []
  const re = /<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(faqMatch[1])) !== null) {
    items.push({ q: stripHtml(m[1]), a: stripHtml(m[2]) })
  }
  return items
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)

  // Dynamic post (from Supabase / n8n workflow)
  if (!post) {
    const dyn = await getDynamicPost(slug)
    if (!dyn) notFound()

    const date = new Date(dyn.published_at).toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' })
    const image = dyn.image_url ?? '/editorial-skin.jpg'
    const related = getRelatedPosts(slug, dyn.category)
    const faqItems = extractFaqItems(dyn.html)
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: dyn.title,
      description: dyn.meta_description ?? dyn.excerpt,
      image: dyn.image_url ?? `${BASE_URL}/editorial-skin.jpg`,
      url: `${BASE_URL}/journal/${slug}`,
      datePublished: dyn.published_at,
      dateModified: dyn.published_at,
      inLanguage: 'nl-NL',
      articleSection: dyn.category,
      author: { '@type': 'Organization', name: 'MAUYI', url: BASE_URL },
      publisher: { '@type': 'Organization', name: 'MAUYI', url: BASE_URL, logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/journal/${slug}` },
      isPartOf: { '@type': 'Periodical', name: 'MAUYI Journal', url: `${BASE_URL}/journal` },
    }
    const faqSchema = faqItems.length > 0 ? {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    } : null

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${BASE_URL}/journal` },
        { '@type': 'ListItem', position: 3, name: dyn.title, item: `${BASE_URL}/journal/${slug}` },
      ],
    }

    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }} />
        {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
        <JournalArticle slug={slug} title={dyn.title} category={dyn.category} excerpt={dyn.excerpt} date={date} readTime={dyn.read_time} image={image} imageAlt={dyn.image_alt ?? ''} related={related}>
          <div className="prose-journal" dangerouslySetInnerHTML={{ __html: sanitizeHtml(dyn.html) }}/>
        </JournalArticle>
      </>
    )
  }

  const related = getRelatedPosts(slug, post.category)

  const faqItems = post.body.filter((s) => s.type === 'faq').flatMap((s) => s.content as FaqItem[])
  const faqSchema = faqItems.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  } : null

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seo.description,
    image: `${BASE_URL}${post.image}`,
    url: `${BASE_URL}/journal/${slug}`,
    datePublished: post.dateISO,
    dateModified: post.updatedISO ?? post.dateISO,
    inLanguage: 'nl-NL',
    articleSection: post.category,
    author: { '@type': 'Organization', name: 'MAUYI', url: BASE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'MAUYI',
      url: BASE_URL,
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/journal/${slug}` },
    isPartOf: { '@type': 'Periodical', name: 'MAUYI Journal', url: `${BASE_URL}/journal` },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Journal', item: `${BASE_URL}/journal` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${BASE_URL}/journal/${slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />}
      <JournalArticle slug={slug} title={post.title} category={post.category} excerpt={post.excerpt}
        date={post.updatedISO ? 'Bijgewerkt op ' + new Intl.DateTimeFormat('nl-NL', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(post.updatedISO)) : post.date}
        readTime={post.readTime} image={post.image} related={related}
        headings={post.body.flatMap((section,i) => section.type === 'h2' || section.type === 'faq'
          ? [{id:'sectie-'+i,label:section.type === 'faq' ? 'Veelgestelde vragen' : String(section.content)}] : [])}>
        <div className="reading-prose space-y-5">{post.body.map(renderSection)}</div>
        {post.source && <p className="mt-8 border-t border-stone-200 pt-4 text-sm">
          <a className="underline underline-offset-4" href={post.source.url}>{post.source.label}</a>
        </p>}
      </JournalArticle>
    </>
  )
}
