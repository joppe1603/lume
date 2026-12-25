'use client'

import { CartProvider } from '@/contexts/CartContext'
import ConsentAnalytics from '@/components/ConsentAnalytics'
import ActiePopup from '@/components/startactie/ActiePopup'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <ConsentAnalytics />
      {children}
      <ActiePopup />
    </CartProvider>
  )
}
