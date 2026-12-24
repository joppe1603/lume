'use client'

import { useRef, useState } from 'react'
import { showCart } from '../mauyi/mand'

type Item = { id: string; price: number }

export default function BasisKnop({ items, total }: { items: Item[]; total: number }) {
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(false)
  const done = () => {
    pending.current = false
    setBusy(false)
  }
  async function add() {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    setNotice('')
    try {
      const response = await fetch('/api/collection', { cache: 'no-store', signal: AbortSignal.timeout(8000) })
      if (!response.ok) throw new Error()
      const current = await response.json()
      if (!items.every(({ id, price }) => current.preview?.[id] && current.prices?.[id] === price)) {
        setNotice('Een prijs of product is gewijzigd. Bekijk de producten hierboven voor de actuele keuze.')
        return done()
      }
      if (!showCart({ item: { set: items.map(({ id }) => id) }, summary: 'De Basis', onReturn: done })) {
        setNotice('Open een product hierboven om het los in je winkelmand te leggen.')
        done()
      }
    } catch {
      setNotice('Toevoegen lukte niet. Probeer het opnieuw of open een product hierboven.')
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
