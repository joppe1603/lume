'use client'

import { useMemo, useState } from 'react'
import { findAnswers, jumpTo, topicTerms, type JournalQuestion, type SearchArticle } from '@/lib/journal-zoeken'
import Image from 'next/image'
import { campaignThumb } from '@/lib/collectie/campaign'
import Link from 'next/link'
import { Plus, Search } from './mauyi/icons'
import './journal.css'

export type JournalListing = {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  image: string
  imageAlt?: string
  questions: JournalQuestion[]
}

const subjects: [string, string[]][] = [
  ['Dagelijkse routine en zonbescherming', ['huidverzorging-routine-ochtend-avond', 'skincare-routine-volgorde', 'zonnebescherming-skincare-routine', 'waarom-minder-beter-werkt']],
  ['Haar en krullen', ['leave-in-of-conditioner']],
  ['Droge huid en huidbarrière', ['parfumvrij-of-geurloos', 'huidbarriere-herstellen', 'droge-huid-routine-verzorging', 'vochtarme-huid']],
  ['Serums en hyaluronzuur', ['hyaluronzuur-serum-gids', 'serum-of-creme', 'vette-huid', 'mannen', 'onder-make-up', 'met-niacinamide', 'met-retinol', 'ochtend-of-avond']],
  ['Vitamine C en niacinamide', ['vitamine-c-serum-gids', 'niacinamide-serum-gids', 'niacinamide-gevoelige-huid']],
  ['Retinol en gevoelige huid', ['retinol-beginners-gids', 'retinol-bijwerkingen-gevoelige-huid', 'retinol-niacinamide-samen-gebruiken']],
  ['Bakuchiol, collageen en zwangerschap', ['wat-is-bakuchiol', 'bakuchiol-vs-retinol', 'collageen-stimuleren-huid', 'bakuchiol-zwangerschap']],
  ['Poriën, puistjes en verkleuringen', ['acne-littekens-verminderen', 'pigmentvlekken-verminderen-serum', 'porieen-verkleinen-tips']],
  ['Formules van andere merken', ['la-roche-posay', 'neutrogena', 'paulas-choice', 'the-ordinary']],
]

function SubjectIndex({ guides }: { guides: SearchArticle[] }) {
  const bySlug = new Map(guides.map((guide) => [guide.slug, guide]))
  return (
    <nav id="alle-vragen" className="journal-subjects" aria-labelledby="vragen-per-onderwerp">
      <h2 className="heading" id="vragen-per-onderwerp">Vragen per onderwerp</h2>
      <div>
        {subjects.map(([title, slugs]) => {
          const links = slugs.flatMap((slug) => {
            const post = bySlug.get(slug)
            return post ? post.questions.map((item) => jumpTo(post.slug, item, post.path)) : []
          })
          return links.length ? (
            <details key={title}>
              <summary>{title}<Plus size={19} aria-hidden="true" /></summary>
              <ul>
                {links.map(({ path, q }) => <li key={path}><a href={path}>{q}</a></li>)}
              </ul>
            </details>
          ) : null
        })}
      </div>
    </nav>
  )
}

const shortcuts = ['vraag-vitamine-c-hoe-vaak', 'vraag-retinol-creme', 'vraag-routine-droog', 'vraag-littekens-puistjes']

export default function JournalPageContent({ posts, comparisons }: { posts: JournalListing[]; comparisons: SearchArticle[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const categories = Array.from(new Set(posts.map((post) => post.category))).sort()
  const articles = useMemo(() => posts.filter((post) => !category || post.category === category), [category, posts])
  const terms = topicTerms(query)
  const answers = useMemo(() => {
    if (query.trim()) return findAnswers(category ? articles : [...articles, ...comparisons], query)
    return articles.flatMap(({ questions, slug }) => questions
      .filter(({ id }) => category || shortcuts.includes(id))
      .map((item) => jumpTo(slug, item)))
      .sort((a, b) => category ? 0 : shortcuts.indexOf(a.id) - shortcuts.indexOf(b.id))
      .slice(0, 4)
  }, [articles, category, comparisons, query])
  const order = (slug: string) => {
    const pos = answers.findIndex((a) => a.slug === slug)
    return pos === -1 ? answers.length : pos
  }
  const visible = query.trim() ? articles.filter((post) => {
    if (answers.some((a) => a.slug === post.slug)) return true
    const haystack = topicTerms([post.title, post.excerpt, post.category, post.slug, ...post.questions.map((q) => q.q)].join(' ')).join(' ')
    return terms.length > 0 && terms.every((term) => haystack.includes(term))
  }).sort((a, b) => order(a.slug) - order(b.slug)) : articles
  const featured = posts.find((post) => post.slug === 'vitamine-c-serum-gids') || posts[0]

  return (
    <main className="journal">
      <header className="journal-feature">
        <div>
          <h1>MAUYI Journal</h1>
          {featured && (
            <>
              <h2>{featured.title}</h2>
              <p className="lead">{featured.excerpt}</p>
              <div className="action-row">
                <Link href={'/journal/' + featured.slug} className="action">
                  Lees het artikel
                </Link>
                <a href="#artikelen" className="text-link">
                  Alle artikelen
                </a>
              </div>
            </>
          )}
        </div>
        <figure>
          <Image
            src={featured?.image || '/editorial-skin.jpg'}
            alt={featured?.imageAlt || ''}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        </figure>
      </header>
      <section className="journal-list" id="artikelen" aria-labelledby="alle-gidsen">
        <div className="journal-heading">
          <h2 id="alle-gidsen" className="heading">
            Alle artikelen
          </h2>
          <label data-private>
            <span className="sr-only">Zoek in het Journal</span>
            <Search size={20} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Zoek op huid of haar"
              maxLength={240}
              autoComplete="off"
            />
          </label>
        </div>
        <div className="journal-filters">
          <div role="group" aria-label="Filter op categorie">
            {['', ...categories].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === category}
                onClick={() => setCategory(name)}
              >
                {name || 'Alles'}
              </button>
            ))}
          </div>
          <span role="status">{visible.length === 1 ? '1 artikel' : visible.length + ' artikelen'}</span>
        </div>
        {answers.length > 0 && (
          <nav className="journal-jumps" aria-labelledby="direct-antwoord">
            <h3 id="direct-antwoord">Direct naar het antwoord</h3>
            <ul>
              {answers.map((answer) => (
                <li key={answer.path}><a href={answer.path}>{answer.q}</a></li>
              ))}
            </ul>
          </nav>
        )}
        {!query && !category && (
          <div className="journal-jump-title">
            <a href="#alle-vragen">Alle vragen per onderwerp</a>
          </div>
        )}
        {visible.length ? (
          <div className="journal-grid">
            {visible.map((post) => (
              <Link key={post.slug} href={'/journal/' + post.slug}>
                <figure>
                  <Image
                    src={campaignThumb(post.image)}
                    alt=""
                    fill
                    sizes="(max-width:660px) 90vw, (max-width:960px) 45vw, 30vw"
                    unoptimized={post.image.startsWith('http') || post.image.startsWith('/kassa/')}
                  />
                </figure>
                <small>
                  {post.category}
                  {post.readTime && '   /   ' + post.readTime + ' lezen'}
                </small>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="journal-empty">
            {!answers.length && <p>Geen artikel gevonden. Probeer een ander zoekwoord of wis het filter.</p>}
            <button
              type="button"
              className="action action-outline"
              onClick={() => {
                setCategory('')
                setQuery('')
              }}
            >
              Toon alle artikelen
            </button>
          </div>
        )}
      </section>
      <SubjectIndex guides={[...posts, ...comparisons]} />
      <aside className="skin-question">
        <h2 className="heading">Van advies naar je eigen routine</h2>
        <p>Begin met de stap die je zoekt. Voor je gezicht, je haar of je lichaam.</p>
        <nav className="action-row" aria-label="Kies je verzorging" style={{ justifyContent: 'center' }}>
          <Link href="/keuzehulp" className="action" prefetch={false}>Help me kiezen</Link>
          <Link href="/routine" className="text-link" prefetch={false}>Bekijk alle routines</Link>
          <Link href="/shop" className="text-link" prefetch={false}>Shop de collectie</Link>
        </nav>
      </aside>
    </main>
  )
}
