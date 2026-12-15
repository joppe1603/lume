import { jellyService } from '@/lib/jelly-service'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
const channels = new Set([
  'instagram',
  'tiktok',
  'meta',
  'google',
  'ads',
  'shared',
  'launch',
  'launch-a',
  'launch-b',
  'guide',
  'quiz',
  'store',
])
const steps = new Set([
  'visit',
  'product',
  'duo',
  'trio',
  'milk',
  'cream',
  'both',
  'quiz',
  'routine',
  'share',
  'form',
  'checkout',
])
const actions = new Set(['interest', 'unsubscribe', 'flow'])
export async function POST(request: NextRequest, { params }: { params: { action: string } }) {
  if (!actions.has(params.action)) return new Response(null, { status: 404 })
  const origin = request.headers.get('origin')
  if (origin) {
    try {
      if (new URL(origin).host !== request.headers.get('host')) return new Response(null, { status: 403 })
    } catch {
      return new Response(null, { status: 400 })
    }
  }
  if (!request.headers.get('content-type')?.startsWith('application/json'))
    return new Response(null, { status: 415 })
  try {
    const payload = await request.text()
    if (payload.length > 5000) return new Response(null, { status: 413 })
    if (params.action === 'flow') {
      let row
      try {
        row = JSON.parse(payload)
      } catch {
        return new Response(null, { status: 400 })
      }
      const stages = Array.isArray(row?.stage) ? row.stage : [row?.stage]
      if (
        row?.analytics !== true ||
        !channels.has(row.channel) ||
        Object.keys(row).length !== 3 ||
        !stages.length ||
        stages.length > 3 ||
        stages.some((step: unknown) => typeof step !== 'string' || !steps.has(step)) ||
        new Set(stages).size !== stages.length
      ) {
        return new Response(null, { status: 400 })
      }
    }
    const response = await fetch(jellyService(params.action), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    })
    return NextResponse.json(await response.json(), {
      status: response.status,
      headers: { 'Cache-Control': 'no-store' },
    })
  } catch {
    return NextResponse.json({ error: 'De verbinding is onderbroken. Probeer het opnieuw.' }, { status: 503 })
  }
}
