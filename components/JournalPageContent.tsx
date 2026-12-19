'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search } from './mauyi/icons'
import './journal.css'

export type JournalListing = {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  image: string
}
const normalize = (text: string) =>
  text
    .toLocaleLowerCase('nl')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export default function JournalPageContent({ posts }: { posts: JournalListing[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const categories = Array.from(new Set(posts.map((post) => post.category))).sort()
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)
  const visible = posts.filter(
    (post) =>
      (!category || post.category === category) &&
      terms.every((term) =>
        normalize([post.title, post.excerpt, post.category, post.slug].join(' ')).includes(term),
      ),
  )
  const featured = posts.find((post) => post.slug === 'hyaluronzuur-serum-gids') || posts[0]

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
            src="/jelly/plank.webp"
            alt="Jelly Serum op de rand van een wastafel in ochtendlicht"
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
              placeholder="Zoek een onderwerp"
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
        {visible.length ? (
          <div className="journal-grid">
            {visible.map((post) => (
              <Link key={post.slug} href={'/journal/' + post.slug}>
                <figure>
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(max-width:660px) 90vw, (max-width:960px) 45vw, 30vw"
                    unoptimized={post.image.startsWith('http')}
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
            <p>Geen artikel gevonden. Probeer een ander zoekwoord of wis het filter.</p>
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
      <aside className="skin-question">
        <h2 className="heading">Welk serum past bij je?</h2>
        <p>Bekijk de verschillen in textuur, geur en ingrediënten. Of begin met vier vragen over je routine.</p>
        <nav className="action-row" aria-label="Een serum kiezen" style={{ justifyContent: 'center' }}>
          <Link href="/shop/gezicht/serums" className="action" prefetch={false}>
            Bekijk de serums
          </Link>
          <Link href="/hyaluronzuur-serum" className="text-link" prefetch={false}>
            Acht producten met hyaluronzuur
          </Link>
          <Link href="/alternatives" className="text-link" prefetch={false}>
            Vergelijk per merk
          </Link>
          <Link href="/serumtest?via=journal" className="text-link" prefetch={false}>
            Doe de serumtest
          </Link>
        </nav>
      </aside>
    </main>
  )
}
