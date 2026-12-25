'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { endDate, wholeEuro, type Deal } from '@/lib/startactie'
import { loadDeal } from './actie'

export default function ActieBalk({ children }: { children: React.ReactNode }) {
  const [deal, setDeal] = useState<Deal | null>(null)
  useEffect(() => {
    let gone = false
    const timer = setTimeout(() => void loadDeal().then((found) => { if (!gone) setDeal(found) }), 1200)
    return () => {
      gone = true
      clearTimeout(timer)
    }
  }, [])
  if (!deal) return <>{children}</>
  return <Link prefetch={false} href="/#basis">De Basis voor {wholeEuro(deal.cents)} i.p.v. {wholeEuro(deal.regular)}, t/m {endDate(deal)}</Link>
}
