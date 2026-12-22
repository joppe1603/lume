'use client'

import { useMemo, useState } from 'react'

type Row = [title: string, question: string, href: string]

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/hyaluronic acid/g, 'hyaluronzuur').replace(/anti[- ]?aging/g, 'fijne lijntjes')
    .replace(/sodium hyaluronate|hyaluronzuur/g, 'natriumhyaluronaat')
    .replace(/hydrolyzed keratin\b/g, 'gehydrolyseerde keratine')
    .replace(/ascorbyl glucoside/g, 'ascorbylglucoside')
    .replace(/kojic acid/g, 'kojinezuur').replace(/caffeine/g, 'cafeine')
    .replace(/salicylic acid/g, 'salicylzuur').replace(/glycolic acid/g, 'glycolzuur')
    .replace(/zinc pca/g, 'zink pca').replace(/kaolin\b/g, 'kaolien').replace(/inulin\b/g, 'inuline')
    .replace(/beginners/g, 'beginner').replace(/retinol ?serum/g, 'retinol serum')
    .replace(/[^a-z0-9]+/g, ' ').trim()
}

function rank(rows: Row[], query: string) {
  const phrase = normalize(query)
  const words = phrase.split(' ').filter(x => x.length > 1 &&
    !/^(de|het|voor|van|op|een|er|ik|is|en|of|je|mijn|bij|in|hoe|wat|welke|om|met|past|aan|te|mee|goed|kopen|starten|moet)$/.test(x))
  if (!words.length) return []
  return rows.flatMap(row => {
    const title = normalize(row[0])
    const q = normalize(row[1])
    const hits = words.filter(w => title.includes(w) || q.includes(w))
    if (hits.length < words.length - Math.floor(words.length / 4)) return []
    const score = hits.length * 10 + (q.includes(phrase) ? 20 : 0) + (title.includes(phrase) ? 8 : 0)
      + hits.reduce((n, w) => n + (q.includes(w) ? 3 : 1), 0)
    return [{ row, score }]
  }).sort((a,b) => b.score - a.score)
}

export function Zoeken({ guides }: { guides: { q: string; href: string }[] }) {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState<Row[]>()
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle')
  const [limit, setLimit] = useState(6)
  const active = query.trim().length >= 2
  const matches = useMemo(() => active && rows ? rank(rows, query) : [], [active, rows, query])
  async function load() {
    if (rows || state === 'loading') return
    setState('loading')
    try {
      const response = await fetch('/faq/vragen.json', { credentials: 'omit' })
      if (!response.ok) throw new Error()
      const data = await response.json()
      if (!Array.isArray(data)) throw new Error()
      setRows(data)
      setState('idle')
    } catch { setState('failed') }
  }
  return (
    <section className="ma-answers" id="zoeken" aria-label="Zoeken in vragen">
      <label htmlFor="zoek-vraag">Waar wil je meer over weten?</label>
      <input id="zoek-vraag" type="search" autoComplete="off" maxLength={100}
        placeholder="Bijv. parfum, retinol of retour" value={query} onFocus={load}
        onChange={event => { setQuery(event.target.value); setLimit(6); if (state === 'idle') void load() }} />
      <div role="status">
        {active && (state === 'failed' ? 'De vragen laden niet.' : !rows ? 'Vragen laden…' :
          matches.length ? matches.length + (matches.length === 1 ? ' vraag' : ' vragen') :
          'Geen vraag gevonden. Probeer een productnaam of kies hieronder een onderwerp.')}
      </div>
      {active && state === 'failed' && <button className="text-link" onClick={load}>Opnieuw proberen</button>}
      {active && matches.length > 0 && <ul>
        {matches.slice(0,limit).map(({ row: [title, q, href] }) =>
          <li key={href}><a href={href}><span>{title}</span>{q}</a></li>)}
      </ul>}
      {matches.length > limit && <button className="text-link" onClick={() => setLimit(limit + 6)}>Meer vragen tonen</button>}
      {!active && <div className="ma-answers-start">{guides.map(g => <a key={g.href} href={g.href}>{g.q}</a>)}</div>}
    </section>
  )
}
