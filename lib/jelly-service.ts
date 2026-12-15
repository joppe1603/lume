import { cache } from 'react'

export const wooBase = (process.env.MAUYI_WOO_URL || 'https://mauyi-winkel.13-140-207-204.sslip.io').replace(
  /\/$/,
  '',
)
export function jellyService(action: string) {
  return wooBase + '/wp-json/mauyi/v1/' + action
}
export const jellySalesOpen = cache(async function jellySalesOpen() {
  try {
    const response = await fetch(jellyService('availability'), {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3500),
    })
    return response.ok && (await response.json()).sales === true
  } catch {
    return false
  }
})
