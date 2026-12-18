import type { Metadata } from 'next'
import Link from 'next/link'
import { unified } from 'unified'
import parse from 'rehype-parse'
import sanitize, { defaultSchema } from 'rehype-sanitize'
import stringify from 'rehype-stringify'
import { Fragment } from 'react'
import { Plus } from '@/components/mauyi/icons'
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
  result = result.replace(/(<h[23]>[^<]*(?:vragen|faq)[^<]*<\/h[23]>)([\s\S]*)$/i, (_, heading, faqBody) => {
    const cards = faqBody.replace(
      /\s*<h[34]>([\s\S]*?)<\/h[34]>\s*<p>([\s\S]*?)<\/p>/gi,
      '\n<div class="faq-card"><p class="faq-q">$1</p><p class="faq-a">$2</p></div>',
    )
    return heading + '\n<div class="faq-cards">' + cards + '\n</div>'
  })

  return String(
    unified()
      .use(parse, { fragment: true })
      .use(sanitize, {
        ...defaultSchema,
        attributes: {
          ...defaultSchema.attributes,
          div: [['className', 'faq-cards', 'faq-card']],
          p: [['className', 'faq-q', 'faq-a']],
        },
      })
      .use(stringify)
      .processSync(result),
  )
}

async function getDynamicPost(slug: string): Promise<DynamicPost | null> {
  try {
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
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
      title,
      description,
      url: `${BASE_URL}/journal/${slug}`,
      type: 'article',
      publishedTime: dyn.published_at,
      authors: ['MAUYI'],
      images: [{ url: image, width: 1344, height: 768, alt: dyn.image_alt ?? dyn.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

function MorningChoice() {
  return (
    <aside className="reading-serum" aria-label="Een serum voor stap twee">
      <img
        src="/jelly/flacon-en-doos.webp"
        width="144"
        height="164"
        loading="lazy"
        alt="Jelly Serum in een pipetflacon van 30 ml"
      />
      <div>
        <span>Stap 2 · Na het reinigen</span>
        <strong>Jelly Serum</strong>
        <p>Een dunne laag onder je crème. Met hyaluronzuur en glycerine. Bevat parfum.</p>
        <p>30 ml · €39 inclusief bezorging in Nederland</p>
        <Link
          className="action"
          href="/products/jelly-serum?via=huidverzorging-routine-ochtend-avond#verkrijgbaar"
        >
          Bekijk Jelly Serum
        </Link>
      </div>
    </aside>
  )
}

function renderSection(section: Section, i: number) {
  switch (section.type) {
    case 'h2':
      return (
        <h2 key={i} id={'sectie-' + i}>
          {section.content as string}
        </h2>
      )
    case 'h3':
      return <h3 key={i}>{section.content as string}</h3>
    case 'p':
      return <p key={i}>{section.content as string}</p>
    case 'ul':
      return (
        <ul key={i}>
          {(section.content as string[]).map((text, j) => (
            <li key={j}>{text}</li>
          ))}
        </ul>
      )
    case 'callout':
      return (
        <aside key={i} className="reading-note">
          {section.content as string}
        </aside>
      )
    case 'comparison': {
      const item = section.content as ComparisonLink
      return (
        <aside className="reading-note" key={i}>
          <p>{item.text}</p>
          <Link className="text-link" href={item.href}>
            {item.label}
          </Link>
        </aside>
      )
    }
    case 'faq':
      return (
        <section className="reading-faq" key={i}>
          <h2 id={'sectie-' + i}>Veelgestelde vragen</h2>
          <div className="accordions">
            {(section.content as FaqItem[]).map((item, j) => (
              <details key={j}>
                <summary>
                  {item.q}
                  <Plus size={19} />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )
    default:
      return null
  }
}

function getRelatedPosts(currentSlug: string, currentCategory: string) {
  const all = getAllPosts()
  // Same category first, then others, exclude current
  const sameCategory = all.filter((p) => p.slug !== currentSlug && p.category === currentCategory)
  const words = currentSlug.split('-').filter((word) => word.length > 3)
  sameCategory.sort(
    (a, b) =>
      words.filter((word) => b.slug.includes(word)).length -
      words.filter((word) => a.slug.includes(word)).length,
  )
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

export default async function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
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
      publisher: {
        '@type': 'Organization',
        name: 'MAUYI',
        url: BASE_URL,
        logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/journal/${slug}` },
      isPartOf: { '@type': 'Periodical', name: 'MAUYI Journal', url: `${BASE_URL}/journal` },
    }
    const faqSchema =
      faqItems.length > 0
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          }
        : null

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
        />
        {faqSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
        />
        <JournalArticle
          slug={slug}
          title={dyn.title}
          category={dyn.category}
          excerpt={dyn.excerpt}
          date={date}
          readTime={dyn.read_time}
          image={image}
          imageAlt={dyn.image_alt ?? ''}
          related={related}
        >
          <div className="prose-journal" dangerouslySetInnerHTML={{ __html: sanitizeHtml(dyn.html) }} />
        </JournalArticle>
      </>
    )
  }

  const related = getRelatedPosts(slug, post.category)

  const faqItems = post.body.filter((s) => s.type === 'faq').flatMap((s) => s.content as FaqItem[])
  const faqSchema =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
        />
      )}
      <JournalArticle
        slug={slug}
        title={post.title}
        category={post.category}
        excerpt={post.excerpt}
        date={
          post.updatedISO
            ? 'Bijgewerkt op ' +
              new Intl.DateTimeFormat('nl-NL', { dateStyle: 'long', timeZone: 'UTC' }).format(
                new Date(post.updatedISO),
              )
            : post.date
        }
        readTime={post.readTime}
        image={post.image}
        related={related}
        headings={post.body.flatMap((section, i) =>
          section.type === 'h2' || section.type === 'faq'
            ? [
                {
                  id: 'sectie-' + i,
                  label: section.type === 'faq' ? 'Veelgestelde vragen' : String(section.content),
                },
              ]
            : [],
        )}
      >
        <div
          className="reading-prose"
          id={slug === 'huidverzorging-routine-ochtend-avond' ? 'ochtendstappen' : undefined}
        >
          {post.body.map((section, i) => (
            <Fragment key={i}>
              {renderSection(section, i)}
              {slug === 'huidverzorging-routine-ochtend-avond' &&
                section.type === 'ul' &&
                post.body.findIndex((s) => s.type === 'ul') === i && <MorningChoice />}
            </Fragment>
          ))}
        </div>
        {post.sources?.length ? (
          <aside className="reading-source" aria-label="Bronnen">
            <h2>Bronnen</h2>
            <ul>
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url}>{source.label}</a>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </JournalArticle>
    </>
  )
}
