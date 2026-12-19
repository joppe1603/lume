import { NextResponse } from 'next/server'

// Never replay a cached order against WooCommerce.
export async function POST() {
  return NextResponse.json(
    { error: 'Deze winkelmand is verlopen. Kies je producten opnieuw in de winkel.', productUrl: '/shop' },
    { status: 410, headers: { 'Cache-Control': 'private, no-store' } },
  )
}
