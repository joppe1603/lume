import { jellyService } from '@/lib/jelly-service'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
const actions = new Set(['interest', 'unsubscribe'])
export async function POST(request: NextRequest, { params }: { params: { action: string } }) {
  if (!actions.has(params.action)) return new Response(null, { status: 404 })
  const origin = request.headers.get('origin')
  if ((origin && origin !== request.nextUrl.origin && origin !== 'https://' + request.headers.get('host')) || !request.headers.get('content-type')?.startsWith('application/json')) {
    return new Response(null, { status: 403 })
  }
  try {
    const payload = await request.text()
    if (payload.length > 5000) return new Response(null, { status: 413 })
    const response = await fetch(jellyService(params.action), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: payload, cache: 'no-store', signal: AbortSignal.timeout(15000),
    })
    return NextResponse.json(await response.json(), { status: response.status, headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json({ error: 'De verbinding is onderbroken. Probeer het opnieuw.' }, { status: 503 })
  }
}
