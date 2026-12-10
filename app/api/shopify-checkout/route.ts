import { NextRequest, NextResponse } from 'next/server'
export async function POST(request: NextRequest) {
  return NextResponse.redirect(new URL('/products/jelly-serum', request.url),303)
}
