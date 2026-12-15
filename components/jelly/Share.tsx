'use client'

import { useState } from 'react'
import { jellyOffer, selectionPath, type JellyPack, type JellyExtras } from '@/lib/jelly'
import { SITE_URL } from '@/lib/site-metadata'
import { countStep } from '@/lib/jelly-flow'

export function ShareDuo({
  label = 'Deel het duo',
  pack = 'duo',
  extras = 'none',
}: {
  label?: string
  pack?: JellyPack
  extras?: JellyExtras
}) {
  const { contents, unit, total } = jellyOffer(pack, extras)
  const [manual, setManual] = useState(false)
  const [result, setResult] = useState('')
  // Construct the public link from scratch. Never forward the current URL,
  // attribution tags, email, quiz state, or private cancellation token.
  const link =
    SITE_URL +
    selectionPath(
      pack,
      extras,
      extras !== 'none' ? 'gedeeld-routine' : pack === 'single' ? 'gedeeld' : 'gedeeld-' + pack,
    )
  async function share() {
    setManual(false)
    setResult('')
    if (navigator.share) {
      try {
        countStep('share')
        await navigator.share({
          title: 'MAUYI · ' + contents,
          text:
            extras !== 'none' || pack === 'single'
              ? 'Deze combinatie kost €' + total + ' inclusief bezorging in Nederland.'
              : 'Samen bestellen? We hebben dan ieder een flacon van 30 ml voor €' +
                unit +
                '. Eén pakket op één adres.',
          url: link,
        })
        return
      } catch (reason) {
        if (reason instanceof Error && reason.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(link)
      countStep('share')
      setResult('Link gekopieerd. Plak hem in je bericht.')
    } catch {
      setManual(true)
    }
  }

  return (
    <div className="duo-share">
      <button className="text-link" type="button" onClick={share}>
        <svg
          width="18"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2" />
        </svg>
        <span>{label}</span>
      </button>
      <span role="status">{result}</span>
      {manual && (
        <label>
          Kopieer deze link
          <input type="url" readOnly value={link} onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </div>
  )
}
