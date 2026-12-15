import { redirect } from 'next/navigation'

// Historical ids are not proof of purchase. Keep the public support path, and
// leave order details to the protected WooCommerce receipt sent to the buyer.
export const dynamic = 'force-dynamic'
export default function PreviousOrder() {
  redirect('/community')
}
