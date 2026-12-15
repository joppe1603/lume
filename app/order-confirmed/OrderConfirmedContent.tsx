'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'

export default function OrderConfirmedContent() {
  const { dispatch } = useCart()
  const searchParams = useSearchParams()
  const orderId = searchParams.get('order_id')
  const hasOrder = !!orderId && /^[a-z0-9-]{8,64}$/i.test(orderId)

  useEffect(() => {
    if (hasOrder) dispatch({ type: 'CLEAR_CART' })
  }, [dispatch, hasOrder])

  return (
    <main className="j-page">
      <h1>Je bestelling</h1>
      <p>
        In de bevestigingsmail van MAUYI vind je je bestelgegevens. Heb je vragen over de betaling of
        bezorging? Mail ons met je bestelnummer.
      </p>
      <div className="action-row">
        {hasOrder && (
          <Link className="action" href={'/orders/' + orderId}>
            Bekijk de bestelstatus
          </Link>
        )}
        <Link className={hasOrder ? 'text-link' : 'action'} href="/retourbeleid">
          Verzending en retour
        </Link>
        <Link className="text-link" href="/community">
          Contact met MAUYI
        </Link>
      </div>
    </main>
  )
}
