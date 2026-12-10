'use client'

import { CartProvider } from '@/contexts/CartContext'
import ConsentAnalytics from '@/components/ConsentAnalytics'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <ConsentAnalytics />
      {children}
    </CartProvider>
  )
}
