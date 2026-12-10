import { redirect } from 'next/navigation'
import { wooBase } from '@/lib/jelly-service'
export const metadata = { robots: { index: false, follow: false } }
export default function Winkel(){redirect(wooBase+'/product/jelly-serum/')}
