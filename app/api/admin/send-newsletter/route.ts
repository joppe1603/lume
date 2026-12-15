import { NextResponse } from 'next/server'

// Reset permissions never transfer to a different product or audience.
export async function POST() {
  return NextResponse.json(
    {
      error: 'Deze Reset-campagne is afgesloten. Bekijk het Jelly Serum op mauyi.nl.',
      productUrl: '/products/jelly-serum',
    },
    { status: 410 },
  )
}
