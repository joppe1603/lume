import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import { unified } from 'unified'
import parse from 'rehype-parse'
import sanitize, { defaultSchema } from 'rehype-sanitize'
import stringify from 'rehype-stringify'
import { Fragment } from 'react'
import { Plus } from '@/components/mauyi/icons'
import JournalArticle from '@/components/JournalArticle'
import VraagAnker from '@/components/VraagAnker'
import RelatedQuestions from '@/components/RelatedQuestions'
import JournalChoice, { journalChoice, drySkinOptions, CreamList } from '@/components/JournalChoice'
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
        images: [{ url: `${BASE_URL}${post.image}`, alt: post.imageAlt }],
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

function renderSection(section: Section, i: number) {
  switch (section.type) {
    case 'h2':
      return (
        <h2 key={i} id={section.anchor ?? 'sectie-' + i}>
          {section.content as string}
        </h2>
      )
    case 'h3':
      return <h3 key={i}>{section.content as string}</h3>
    case 'p':
      return <p key={i}>{section.content as string}</p>
    case 'ol':
      return <ol key={i}>{(section.content as string[]).map(text => <li key={text}>{text}</li>)}</ol>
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
              <details key={item.id ?? j} id={item.id}>
                <summary>
                  {item.q}
                  <Plus size={19} />
                </summary>
                <p>{item.a}</p>
                {item.link && (
                  <div className="reading-follow">
                    <a href={item.link[1]}>{item.link[0]}</a>
                  </div>
                )}
                {item.source && (
                  <div className="reading-proof">
                    <a href={item.source[1]}>{item.source[0]}</a>
                  </div>
                )}
              </details>
            ))}
          </div>
        </section>
      )
    default:
      return null
  }
}

// Curated reading order for the published guides. CMS articles can fall back to topic matching.
const routineChoices = [
  ['De volgorde van reinigen tot zonnebrand', '/journal/skincare-routine-volgorde#vraag-volgorde-basis'],
  ['Liever zo min mogelijk producten', '/journal/waarom-minder-beter-werkt#vraag-korte-routine'],
  ['Een droge, gevoelige huid', '/journal/droge-huid-routine-verzorging#vraag-routine-droog'],
  ['Verzorging zonder parfum', '/journal/waarom-minder-beter-werkt#vraag-geur-ochtend'],
  ['Voor het eerst retinol in de avond', '/journal/retinol-beginners-gids#vraag-retinol-avond'],
]

const nextReads: Record<string, string[]> = {
  'parfumvrij-of-geurloos': ['droge-huid-routine-verzorging', 'huidbarriere-herstellen', 'huidverzorging-routine-ochtend-avond'],
  'leave-in-of-conditioner': ['parfumvrij-of-geurloos'],
  'bakuchiol-vs-retinol': ['retinol-beginners-gids', 'retinol-niacinamide-samen-gebruiken', 'bakuchiol-zwangerschap'],
  'waarom-minder-beter-werkt': ['huidverzorging-routine-ochtend-avond', 'skincare-routine-volgorde', 'droge-huid-routine-verzorging'],
  'retinol-beginners-gids': ['retinol-bijwerkingen-gevoelige-huid', 'retinol-niacinamide-samen-gebruiken', 'bakuchiol-vs-retinol'],
  'huidbarriere-herstellen': ['porieen-verkleinen-tips', 'niacinamide-gevoelige-huid', 'waarom-minder-beter-werkt'],
  'niacinamide-serum-gids': ['niacinamide-gevoelige-huid', 'retinol-niacinamide-samen-gebruiken', 'hyaluronzuur-serum-gids'],
  'vitamine-c-serum-gids': ['pigmentvlekken-verminderen-serum', 'zonnebescherming-skincare-routine', 'skincare-routine-volgorde'],
  'hyaluronzuur-serum-gids': ['skincare-routine-volgorde', 'droge-huid-routine-verzorging', 'niacinamide-serum-gids'],
  'huidverzorging-routine-ochtend-avond': ['skincare-routine-volgorde', 'zonnebescherming-skincare-routine', 'waarom-minder-beter-werkt'],
  'retinol-niacinamide-samen-gebruiken': ['retinol-beginners-gids', 'niacinamide-serum-gids', 'retinol-bijwerkingen-gevoelige-huid'],
  'pigmentvlekken-verminderen-serum': ['vitamine-c-serum-gids', 'zonnebescherming-skincare-routine', 'porieen-verkleinen-tips'],
  'retinol-bijwerkingen-gevoelige-huid': ['retinol-beginners-gids', 'retinol-niacinamide-samen-gebruiken', 'droge-huid-routine-verzorging'],
  'porieen-verkleinen-tips': ['niacinamide-serum-gids', 'niacinamide-gevoelige-huid', 'acne-littekens-verminderen'],
  'skincare-routine-volgorde': ['huidverzorging-routine-ochtend-avond', 'hyaluronzuur-serum-gids', 'vitamine-c-serum-gids'],
  'collageen-stimuleren-huid': ['bakuchiol-vs-retinol', 'retinol-beginners-gids', 'zonnebescherming-skincare-routine'],
  'niacinamide-gevoelige-huid': ['huidbarriere-herstellen', 'droge-huid-routine-verzorging', 'waarom-minder-beter-werkt'],
  'bakuchiol-zwangerschap': ['bakuchiol-vs-retinol', 'waarom-minder-beter-werkt', 'huidbarriere-herstellen'],
  'wat-is-bakuchiol': ['bakuchiol-zwangerschap', 'retinol-beginners-gids', 'collageen-stimuleren-huid'],
  'acne-littekens-verminderen': ['porieen-verkleinen-tips', 'huidbarriere-herstellen', 'waarom-minder-beter-werkt'],
  'zonnebescherming-skincare-routine': ['vitamine-c-serum-gids', 'huidverzorging-routine-ochtend-avond', 'pigmentvlekken-verminderen-serum'],
  'droge-huid-routine-verzorging': ['huidbarriere-herstellen', 'parfumvrij-of-geurloos', 'hyaluronzuur-serum-gids'],
}

function getRelatedPosts(currentSlug: string, currentCategory: string) {
  const links = Object.hasOwn(nextReads, currentSlug) ? nextReads[currentSlug] : []
  const curated = links.map(getPost).filter((post) => post !== undefined).filter((post) => post.slug !== currentSlug)
  if (curated.length && (curated.length === 3 || currentCategory === 'Haar')) return curated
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
  const pick = await journalChoice(slug, post.body)
  const showOil = slug === 'bakuchiol-vs-retinol' || slug === 'wat-is-bakuchiol'
  const creams = slug === 'droge-huid-routine-verzorging' ? await drySkinOptions() : []

  const faqItems = post.body.filter((s) => s.type === 'faq').flatMap((s) => s.content as FaqItem[])
  const faqSchema =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            ...(item.id ? { '@id': `${BASE_URL}/journal/${slug}#${item.id}` } : {}),
            '@type': 'Question',
            name: item.q,
            ...(item.id && { url: `${BASE_URL}/journal/${slug}#${item.id}` }),
            ...(item.source && { citation: { '@type': 'CreativeWork', name: item.source[0], url: item.source[1] } }),
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${BASE_URL}/journal/${slug}#artikel`,
    headline: post.title,
    ...(creams.length > 0 && { mentions: creams.map(item => ({
      '@id': item.entityId, name: item.title, url: BASE_URL + item.href,
    })) }),
    ...(pick?.entityId && { mentions: { '@id': pick.entityId, name: pick.title, url: BASE_URL + pick.href } }),
    ...(post.sources?.length && {
      citation: post.sources.map(({ label, url }) => ({ '@type': 'CreativeWork', name: label, url })),
    }),
    description: post.seo.description,
    image: `${BASE_URL}${post.image}`,
    url: `${BASE_URL}/journal/${slug}`,
    datePublished: post.dateISO,
    dateModified: post.updatedISO ?? post.dateISO,
    inLanguage: 'nl-NL',
    articleSection: post.category,
    author: { '@type': 'Organization', '@id': `${BASE_URL}/#organisatie`, name: 'MAUYI', url: BASE_URL },
    publisher: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organisatie`,
      name: 'MAUYI',
      url: BASE_URL,
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/journal/${slug}` },
    isPartOf: { '@type': 'CollectionPage', '@id': `${BASE_URL}/journal#collectie`, name: 'MAUYI Journal', url: `${BASE_URL}/journal` },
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
      <VraagAnker article={slug} />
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
        imageAlt={post.imageAlt}
        related={related}
        featuredProduct={showOil && pick ? (
          <Link className="reading-oil" href={pick.href} prefetch={false}>
            <Image src={pick.photo} width={70} height={90} sizes="70px" alt="" />
            <span>
              <strong>Olieserum met bakuchiol</strong>
              <span>{pick.details}</span>
              <b>Bekijk het olieserum</b>
            </span>
          </Link>
        ) : null}
        questions={faqItems.filter((q) => q.id).slice(0, 2).map((q) => ({ id: q.id!, label: q.q }))}
        headings={post.body.flatMap((section, i) =>
          section.type === 'h2' || section.type === 'faq'
            ? [
                {
                  id: section.anchor ?? 'sectie-' + i,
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
              {pick?.before === i && <JournalChoice pick={pick} />}
              {slug === 'huidverzorging-routine-ochtend-avond' && section.type === 'faq' && (
                <nav aria-label="Pas je routine aan" className="reading-note reading-adapt">
                  <strong>Pas je routine aan</strong>
                  {routineChoices.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
                </nav>
              )}
              {section.anchor === 'avondstappen' && <span id="sectie-5" aria-hidden="true" />}
              {renderSection(section, i)}
              {slug === 'bakuchiol-vs-retinol' && section.anchor === 'onderzoek' && (
                <table className="reading-study">
                  <caption>De twee crèmes in het <a href="https://pubmed.ncbi.nlm.nih.gov/29947134/">onderzoek met 44 deelnemers</a></caption>
                  <thead><tr><th scope="col">Crème</th><th scope="col">Gebruik</th><th scope="col">Duur</th></tr></thead>
                  <tbody>
                    <tr><th scope="row">0,5% bakuchiol</th><td>Tweemaal per dag</td><td>12 weken</td></tr>
                    <tr><th scope="row">0,5% retinol</th><td>Eenmaal per dag</td><td>12 weken</td></tr>
                  </tbody>
                  <tfoot><tr><td colSpan={3}>Dit zijn de doseringen uit de studie. Het MAUYI-olieserum is hierin niet onderzocht.</td></tr></tfoot>
                </table>
              )}
              {creams.length > 0 && post.body[i - 1]?.anchor === 'cremekeuze' && <CreamList items={creams} />}
            </Fragment>
          ))}
        </div>
        <RelatedQuestions slug={slug} />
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
        {pick && !showOil && pick.before < 0 && (
          <div className="reading-prose"><JournalChoice pick={pick} /></div>
        )}
      </JournalArticle>
    </>
  )
}
