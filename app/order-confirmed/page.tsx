import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Frame } from '@/components/jelly/Store'
import OrderConfirmedContent from './OrderConfirmedContent'

export const metadata: Metadata = {
  title: 'Je bestelling',
  robots: { index: false, follow: false },
}

export default function OrderConfirmedPage() {
  return (
    <Frame>
      <Suspense>
        <OrderConfirmedContent />
      </Suspense>
    </Frame>
  )
}
