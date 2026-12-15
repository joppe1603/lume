// Retired collector. Reject before reading request bodies, identifiers or headers.
export function POST() {
  return new Response(null, { status: 410, headers: { 'Cache-Control': 'no-store' } })
}
