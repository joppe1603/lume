'use client'

import { useRef, useState } from 'react'
import { showCart } from '../mauyi/mand'

type Item = { id: string; price: number }

// The shop checks stock and compares the listed total before it adds anything.
export default function BasisKnop({ items, total, deal = false }: { items: Item[]; total: number; deal?: boolean }) {
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(false)
  function add() {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    setNotice('')
    const done = () => {
      pending.current = false
      setBusy(false)
    }
    const item = { set: items.map(({ id }) => id), cents: Math.round(total * 100), ...(deal && { deal }) }
    if (!showCart({ item, summary: 'De Basis', onReturn: done })) {
      setNotice('Open een product hierboven om het los in je winkelmand te leggen.')
      done()
    }
  }
  return (
    <>
      <button type="button" className="action ma-basics-add" disabled={busy} onClick={add}>
        {busy ? 'Toevoegen…' : `Alle drie in winkelmand · €${total}`}
      </button>
      {notice && <p role="status" className="ma-basics-notice">{notice}</p>}
    </>
  )
}
