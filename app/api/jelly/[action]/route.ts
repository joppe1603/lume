import { jellyService } from '@/lib/jelly-service'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
const channels = new Set([
  'instagram',
  'tiktok',
  'meta',
  'google',
  'ref-google', 'ref-bing', 'ref-ddg', 'ref-chatgpt',
  'ref-perplex', 'ref-gemini', 'ref-claude', 'ref-copilot',
  'ads',
  'shared',
  'launch',
  'launch-a',
  'launch-b',
  'saved',
  'mail-keuze',
  'mail-mandje',
  'mail-herhaal',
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
  'label',
  'save',
  'form',
  'cart',
  'checkout',
])
const actions = new Set(['unsubscribe', 'flow', 'stop', 'remember', 'withdraw'])
export async function POST(request: NextRequest, { params }: { params: { action: string } }) {
  if (params.action === 'interest')
    return new Response(null, { status: 410, headers: { 'Cache-Control': 'no-store' } })
  if (!actions.has(params.action)) return new Response(null, { status: 404 })
  const source = request.nextUrl.searchParams.get('c')
  const oneClick = params.action === 'stop' && source !== null
  const origin = request.headers.get('origin')
  if (origin && !oneClick) {
    try {
      if (new URL(origin).host !== request.headers.get('host')) return new Response(null, { status: 403 })
    } catch {
      return new Response(null, { status: 400 })
    }
  }
  if (Number(request.headers.get('content-length')) > 5000) return new Response(null, { status: 413 })
  const type = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
  if (
    oneClick
      ? type !== 'application/x-www-form-urlencoded' && type !== 'multipart/form-data'
      : type !== 'application/json'
  )
    return new Response(null, { status: 415 })
  try {
    const bytes = await request.arrayBuffer()
    if (bytes.byteLength > 5000) return new Response(null, { status: 413 })
    let payload: string
    if (oneClick) {
      // A mail provider can POST a signed, single-purpose token. Link previews
      // and normal browser GETs cannot cancel a request.
      if (!/^[a-f0-9]{52}$/.test(source)) return new Response(null, { status: 400 })
      try {
        const data = await new Response(bytes, {
          headers: { 'Content-Type': request.headers.get('content-type')! },
        }).formData()
        if (data.get('List-Unsubscribe') !== 'One-Click') return new Response(null, { status: 400 })
      } catch {
        return new Response(null, { status: 400 })
      }
      payload = JSON.stringify({ token: source })
    } else {
      payload = new TextDecoder().decode(bytes)
      if (params.action === 'withdraw') {
        try {
          JSON.parse(payload)
        } catch {
          return new Response(null, { status: 400 })
        }
      }
    }
    if (params.action === 'withdraw') {
      const data = JSON.parse(payload)
      const names = ['order', 'name', 'items', 'email', 'key']
      if (
        !data ||
        typeof data !== 'object' ||
        Object.keys(data).length !== 5 ||
        names.some((n) => typeof data[n] !== 'string' || /[\u0000-\u001f\u007f]/.test(data[n])) ||
        !/^[a-f0-9]{32}$/.test(data.key) ||
        !data.name.trim() ||
        !data.order.trim() ||
        data.name.length > 100 ||
        data.order.length > 100 ||
        data.items.length > 160 ||
        data.email.length > 254 ||
        !/^\S+@\S+\.\S+$/.test(data.email)
      )
        return new Response(null, { status: 400 })
    }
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
      headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
    })
  } catch {
    return NextResponse.json({ error: 'De verbinding is onderbroken. Probeer het opnieuw.' }, { status: 503 })
  }
}
