import { redirect } from 'next/navigation'
import { wooBase, jellySalesOpen } from '@/lib/jelly-service'
export const dynamic = 'force-dynamic'
export default async function Order(){redirect(await jellySalesOpen() ? wooBase+'/product/jelly-serum/' : '/products/jelly-serum')}
