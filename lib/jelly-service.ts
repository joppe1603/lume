import { cache } from 'react'

export const wooBase = (process.env.MAUYI_WOO_URL || 'https://mauyi-winkel.13-140-207-204.sslip.io').replace(
  /\/$/,
  '',
)
export function jellyService(action: string) {
  return wooBase + '/wp-json/mauyi/v1/' + action
}
export const jellyStatus = cache(async function jellyStatus() {
  try {
    const response = await fetch(jellyService('availability'), {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3500),
    })
    const data = response.ok ? await response.json() : null
    const sales = data?.sales === true
    return {
      sales,
      reminders: sales && data?.reminders === true,
      withdrawals: sales || data?.withdrawals === true,
    }
  } catch {
    return { sales: false, reminders: false, withdrawals: false }
  }
})
export async function jellySalesOpen() {
  return (await jellyStatus()).sales
}
