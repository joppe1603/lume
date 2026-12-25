import { NextRequest } from 'next/server'
import { jellySalesOpen, wooBase } from '@/lib/jelly-service'

export const dynamic = 'force-dynamic'
// The shop server is in Europe. Do not send each cart request through the US.
export const preferredRegion = 'fra1'
const publicBase = 'https://mauyi.nl/kassa'
const shopCookie = /^(?:wp_woocommerce_session_[\w]+|woocommerce_[\w-]+|wc_cart_hash_[\w]+)$/
const staticFile =
  /^(?:wp-includes|wp-content\/(?:plugins|themes|uploads))\/[\w./@+-]+\.(?:css|js|woff2?|ttf|svg|png|jpe?g|gif|webp|ico)$/i
const publicCampaign = /^wp-content\/uploads\/mauyi-stories-19\/[a-z0-9-]+-[01]-[a-f0-9]{10}(?:-sm|-card)?\.webp$/
const commercePath =
  /^(?:winkelmand|afrekenen|checkout|cart|start|order-pay|order-received|bestelling-betalen|bestelling-ontvangen)(?:\/[\w-]+)*\/?$/
type Context = { params: { pad?: string[] } }

async function proxy(request: NextRequest, { params }: Context) {
  const path = (params.pad || []).join('/')
  if (
    path.includes('..') ||
    (path &&
      !commercePath.test(path) &&
      !staticFile.test(path) &&
      !/^wp-json\/mollie\/v1\/webhook\/?$/.test(path))
  ) {
    return new Response('Pagina niet gevonden.', { status: 404 })
  }
  const query = request.nextUrl.searchParams
  if (
    query.has('rest_route') ||
    query.has('author') ||
    query.has('s') ||
    query.has('p') ||
    query.has('page_id')
  )
    return new Response(null, { status: 404 })
  if (!path && query.size && !query.has('wc-ajax') && !query.has('wc-api'))
    return new Response(null, { status: 404 })
  if (
    request.method === 'POST' &&
    request.headers.has('origin') &&
    request.headers.get('origin') !== request.nextUrl.origin &&
    request.headers.get('origin') !== 'https://mauyi.nl'
  )
    return new Response(null, { status: 403 })
  const asset = staticFile.test(path)
  if (asset && request.method !== 'GET' && request.method !== 'HEAD')
    return new Response(null, { status: 405 })
  // Receipts and provider notifications remain available while checkout is paused.
  // Never send a closed cart, customer details or checkout AJAX to a test shop.
  const notification =
    path === 'wp-json/mollie/v1/webhook' || (!path && query.has('wc-api') && !query.has('wc-ajax'))
  const receipt =
    /(?:^|\/)(?:order-received|bestelling-ontvangen)\/\d+\/?$/.test(path) && request.method !== 'POST'
  if (!asset && !notification && !receipt && !(await jellySalesOpen())) {
    const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' }
    if (query.has('wc-ajax') || request.method === 'POST') {
      return Response.json(
        { result: 'failure', message: 'Bestellen is op dit moment niet mogelijk.' },
        { status: 403, headers },
      )
    }
    return new Response(null, {
      status: 307,
      headers: { ...headers, Location: '/shop' },
    })
  }
  const url = new URL(wooBase)
  url.pathname = '/' + path + (path && !asset && !path.includes('.') ? '/' : '')
  url.search = request.nextUrl.search
  const headers = new Headers({ 'X-Mauyi-Mount': 'kassa', Accept: request.headers.get('accept') || '*/*' })
  for (const name of ['content-type', 'x-requested-with', 'nonce', 'cart-token']) {
    const value = request.headers.get(name)
    if (value) headers.set(name, value)
  }
  const cookies = request.cookies.getAll().filter((cookie) => shopCookie.test(cookie.name))
  if (!asset && cookies.length)
    headers.set('Cookie', cookies.map((cookie) => cookie.name + '=' + cookie.value).join('; '))
  const body = request.method === 'POST' ? await request.arrayBuffer() : undefined
  // Only a direct checkout probe can skip initializing a brand new session.
  // Normal cart reads still need a real Woo nonce and revision for the next edit.
  if (
    path === 'start' && !query.size && body?.byteLength === 11 &&
    request.headers.get('x-mauyi-direct') === '1' &&
    headers.get('x-requested-with') === 'XMLHttpRequest' &&
    headers.get('content-type')?.split(';')[0] === 'application/x-www-form-urlencoded' &&
    !cookies.length && !headers.has('cart-token') && !headers.has('nonce') &&
    new TextDecoder().decode(body) === 'ma_bag=read'
  ) {
    return new Response(null, { status: 204, headers: {
      'X-Mauyi-Cart': 'no-session',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    } })
  }
  const response = await fetch(url, {
    method: request.method,
    headers,
    body,
    redirect: 'manual',
    cache: 'no-store',
    signal: AbortSignal.timeout(25000),
  })
  const out = new Headers({
    'Cache-Control': asset && response.ok ? 'public, max-age=3600' : 'private, no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'strict-origin',
  })
  for (const name of ['content-type', 'vary', 'nonce', 'cart-token']) {
    const value = response.headers.get(name)
    if (value) out.set(name, value)
  }
  // Only successful public catalogue photographs may be indexed. No cart, order or AJAX route qualifies.
  if (asset && !query.size && response.ok && publicCampaign.test(path) && out.get('content-type')?.split(';')[0] === 'image/webp')
    out.delete('X-Robots-Tag')
  const location = response.headers.get('location')
  if (location) {
    const dest = new URL(location, url)
    out.set(
      'Location',
      dest.origin === new URL(wooBase).origin
        ? publicBase + dest.pathname + dest.search + dest.hash
        : dest.href,
    )
  }
  for (const cookie of response.headers.getSetCookie()) {
    if (shopCookie.test(cookie.slice(0, cookie.indexOf('=')))) {
      out.append(
        'Set-Cookie',
        cookie.replace(/;\s*Domain=[^;]+/gi, '').replace(/;\s*path=[^;]*/i, '; Path=/kassa'),
      )
    }
  }
  return new Response(response.body, { status: response.status, headers: out })
}
export const GET = proxy
export const POST = proxy
