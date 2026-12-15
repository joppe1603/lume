'use client'

import Link from 'next/link'
import { Children, useState, type ReactNode } from 'react'

type Moment = { title: string; lead: string; guide: string; label: string }

export default function RoutineShelf({ tabs, children }: { tabs: Moment[]; children: ReactNode }) {
  const [selected, choose] = useState(0)
  const { guide, lead, label } = tabs[selected]
  const all = Children.toArray(children)
  return (
    <section className="ma-moments" id="jouw-routine" aria-labelledby="ma-steps">
      <div className="ma-home-heading">
        <h2 id="ma-steps">Wat past bij jou?</h2>
        {tabs.length > 1 && (
          <div role="group" aria-label="Kies een moment" className="ma-moments-menu">
            {tabs.map(({ title }, i) => (
              <button
                key={title}
                type="button"
                aria-pressed={i === selected}
                onClick={() => choose(i)}
                aria-controls="ma-steps-list"
              >
                {title}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="ma-moment" id="ma-steps-list">
        <p aria-live="polite">{lead}</p>
        <div key={guide} className="mc-wrap">
          {all[selected]}
        </div>
        <Link href={'/routine/' + guide + (guide === 'ochtend' ? '#ochtendset' : '')} className="action">
          {label}
        </Link>
      </div>
    </section>
  )
}
