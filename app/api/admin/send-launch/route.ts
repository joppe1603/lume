import { NextResponse } from 'next/server'

// A retired endpoint cannot collect consent or send marketing.
export async function POST() {
  return NextResponse.json(
    {
      error: 'Deze link is verlopen. Bekijk de huidige collectie.',
      productUrl: '/shop',
    },
    { status: 410, headers: { 'Cache-Control': 'private, no-store' } },
  )
}
