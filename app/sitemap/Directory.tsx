'use client'

import Link from 'next/link'
import { matchesPage, searchTerms } from '@/lib/page-search'
import { useState } from 'react'

type Group = { title: string; pages: { path: string; label: string }[] }

export default function Directory({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState('')
  const terms = searchTerms(query)
  const sections = groups
    .map((group, index) => ({
      title: group.title,
      id: 'rubriek-' + index,
      pages: group.pages.filter((page) => matchesPage(page, terms, group.title)),
    }))
    .filter((group) => group.pages.length)
  const count = sections.reduce((total, group) => total + group.pages.length, 0)
  return (
    <>
      <div className="directory-tools">
        <label htmlFor="pagina-zoeken">Zoek een pagina</label>
        <div className="directory-search" data-private>
          <input
            id="pagina-zoeken"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Bijv. hyaluronzuur of verzending"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                document.getElementById('pagina-zoeken')?.focus()
              }}
            >
              Wis
            </button>
          )}
        </div>
        <p className="directory-status" role="status">
          {terms.length ? (count === 1 ? '1 pagina gevonden' : count + ' pagina’s gevonden') : ''}
        </p>
      </div>
      <div className="directory-layout">
        {sections.length > 0 && (
          <nav aria-label="Rubrieken" className="directory-nav">
            <ul>
              {sections.map((group) => (
                <li key={group.id}>
                  <a href={'#' + group.id}>{group.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="directory-groups">
          {sections.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={group.id + '-titel'}>
              <h2 id={group.id + '-titel'}>{group.title}</h2>
              <ul>
                {group.pages.map((page) => (
                  <li key={page.path}>
                    <Link href={page.path} prefetch={false}>{page.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!count && <p>Probeer een korter zoekwoord of wis je zoekopdracht om alle pagina’s te bekijken.</p>}
        </div>
      </div>
    </>
  )
}
