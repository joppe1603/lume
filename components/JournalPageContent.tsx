'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import './jelly/editorial.css'

export type JournalListing = {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  image: string
}

export default function JournalPageContent({ posts }: { posts: JournalListing[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const categories = Array.from(new Set(posts.map(post => post.category))).sort()
  const term = query.trim().toLocaleLowerCase('nl')
  const visible = posts.filter(post =>
    (!category || post.category === category) &&
    [post.title, post.excerpt, post.category].some(text => text.toLocaleLowerCase('nl').includes(term))
  )
  const featured = posts.find(post => post.slug === 'hyaluronzuur-serum-gids')

  return <main className="ma-library">
    <header className="ma-library-intro">
      <div>
        <h1>MAUYI <i>Journal</i></h1>
        <p>Welke stap komt na je reiniger? Wat staat er op je serumetiket? Lees de gidsen over ingrediënten, hydratatie en je dagelijkse routine.</p>
        <a href="#artikelen" className="ma-text-link">Bekijk alle gidsen ↓</a>
      </div>
      {featured && <Link className="ma-feature-story" href={'/journal/' + featured.slug}>
        <Image src={featured.image} alt="" fill priority sizes="(max-width: 720px) 100vw, 48vw" />
        <span><small>Uitgelicht</small><strong>Wat doet hyaluronzuur?</strong><u>Lees de gids →</u></span>
      </Link>}
    </header>
    <section className="ma-library-list" id="artikelen" aria-labelledby="alle-gidsen">
      <div className="ma-library-tools">
        <h2 id="alle-gidsen">Alle gidsen</h2>
        <label>Zoek een onderwerp<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Bijv. hyaluronzuur" /></label>
        <label><span id="ma-journal-category-label">Categorie</span><select aria-labelledby="ma-journal-category-label" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">Alle onderwerpen</option>
          {categories.map(name => <option key={name}>{name}</option>)}
        </select></label>
      </div>
      <p className="ma-result-count" role="status">{visible.length === 1 ? '1 gids' : visible.length + ' gidsen'}</p>
      {visible.length ? <div className="ma-library-grid">
        {visible.map(post => <Link key={post.slug} href={'/journal/' + post.slug} className="ma-library-card">
          <div className="ma-card-picture"><Image src={post.image} alt="" fill sizes="(max-width: 650px) 94vw, (max-width: 950px) 45vw, 32vw" unoptimized={post.image.startsWith('http')}/></div>
          <div><small>{post.category} · {post.readTime} lezen</small><h3>{post.title}</h3><p>{post.excerpt}</p></div>
        </Link>)}
      </div> : <div className="ma-library-empty"><p>Geen gids gevonden. Probeer een ander woord of bekijk het hele Journal.</p><button className="ma-text-link" onClick={()=>{setCategory(''); setQuery('')}}>Toon alle gidsen</button></div>}
    </section>
    <aside className="ma-journal-next"><Link href="/routine">Hoe gebruik je het Jelly Serum? <span aria-hidden="true">→</span></Link></aside>
  </main>
}
