'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { JELLY_URL, jellyOffer, type JellyPack, type JellyExtras } from '@/lib/jelly'
import { countStep } from '@/lib/jelly-flow'
import { showCart } from '../mauyi/mand'
import { EntrySource } from './Forms'

export default function OrderButton({
  sales,
  pack = 'single',
  extras = 'none',
  source,
  compact = false,
  priceInSummary = false,
}: {
  sales: boolean
  pack?: JellyPack
  extras?: JellyExtras
  source?: string
  compact?: boolean
  priceInSummary?: boolean
}) {
  const { total, contents } = jellyOffer(pack, extras)
  const lock = useRef(false)
  const [leaving, setLeaving] = useState(false)
  useEffect(() => {
    function reset() {
      lock.current = false
      setLeaving(false)
    }
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])
  if (!sales)
    return (
      <Link className="action" href={JELLY_URL + (source ? '?via=' + source : '')}>
        Bekijk Jelly Serum
      </Link>
    )
  return (
    <form
      className={'ma-direct' + (compact ? ' compact' : ' payment-choice')}
      action="/kassa/start"
      method="post"
      onSubmit={(event) => {
        if (lock.current) {
          event.preventDefault()
          return
        }
        if (showCart({ item: { pack, extras }, direct: event.currentTarget })) {
          event.preventDefault()
          return
        }
        lock.current = true
        setLeaving(true)
        countStep('checkout')
      }}
    >
      <EntrySource />
      <input type="hidden" name="pack" value={pack} />
      <input type="hidden" name="extras" value={extras} />
      <input type="hidden" name="plan" value="full" />
      <button className="action" type="button" aria-disabled={leaving} aria-busy={leaving}
        onClick={e => { if (!showCart({ item: { pack, extras } })) e.currentTarget.form?.requestSubmit() }}>
        {leaving ? (
          'Naar de kassa…'
        ) : (
          <>
            {priceInSummary ? 'In winkelmand' : 'In winkelmand · €' + total}
            <span className="sr-only">
              {' '}
              · {contents}
              {priceInSummary ? ' voor €' + total : ''}
            </span>
          </>
        )}
      </button>
      {!compact && <button className="ma-to-checkout" type="submit">Direct afrekenen</button>}
    </form>
  )
}
