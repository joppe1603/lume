'use client'

import { useEffect, useState } from 'react'
import { readDeal, type Deal } from '@/lib/startactie'

let pending: Promise<Deal | null> | undefined
let readAt = 0

// One request for the page block and the pop-up together.
export function loadDeal() {
  if (!pending || Date.now() - readAt > 60_000) {
    readAt = Date.now()
    pending = fetch('/api/collection', { cache: 'no-store', signal: AbortSignal.timeout(9000) })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => readDeal(data?.deal))
      .catch(() => null)
  }
  return pending
}

export function useCountdown(ends?: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!ends) return
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [ends])
  return ends ? Math.max(0, Math.floor(ends - now / 1000)) : 0
}
