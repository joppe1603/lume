'use client'

import { CartProvider } from '@/contexts/CartContext'
import { LaunchPanel } from './mauyi/LaunchPanel'
import ConsentAnalytics from '@/components/ConsentAnalytics'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <ConsentAnalytics />
      <LaunchPanel>{children}</LaunchPanel>
    </CartProvider>
  )
}
