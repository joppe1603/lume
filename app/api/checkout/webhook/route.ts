// The former Reset checkout is retired. WooCommerce owns its signed Mollie callback
// and fulfilment. Never start a second shipment or append a buyer to a marketing list here.
export const dynamic = 'force-dynamic'
export async function POST() {
  return new Response(null, { status: 410, headers: { 'Cache-Control': 'private, no-store' } })
}
