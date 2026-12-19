import manifest from '@/lib/collectie/studio-store.json'

const catalogue: Record<string, string[]> = manifest

// Only publish files that belong to the approved MAUYI pack for this exact variant.
// An unknown side is permanent. A supplier outage is retryable, never a placeholder.
export async function packPhoto(key: string, side: string) {
  const files = Object.hasOwn(catalogue, key) ? catalogue[key] : []
  const image = /^[012]$/.test(side) && files[Number(side)]
  if (!image || !/^[a-zA-Z0-9_-]+\.jpg$/.test(image)) return new Response(null, { status: 404 })
  try {
    const source = await fetch('https://static.selfnamed.com/store-products/' + image, {
      redirect: 'error', signal: AbortSignal.timeout(8500), next: { revalidate: 86400 },
    })
    if (source.status === 200 && source.body && source.headers.get('content-type')?.startsWith('image/jpeg')) {
      return new Response(source.body, {
        headers: {
          'Content-Type': 'image/jpeg',
          'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
        },
      })
    }
  } catch {
    // The CDN or supplier may be temporarily unavailable.
  }
  return new Response(null, { status: 503, headers: { 'Retry-After': '60', 'Cache-Control': 'no-store' } })
}
