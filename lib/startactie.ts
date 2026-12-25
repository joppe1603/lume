// WooCommerce decides if the promotion runs. The site only shows what it returns.
export type Deal = { set: string[]; cents: number; regular: number; left: number; limit: number; ends: number }

export function readDeal(value: unknown): Deal | null {
  if (!value || typeof value !== 'object') return null
  const { set, cents, regular, left, limit, ends } = value as Record<string, unknown>
  if (!Array.isArray(set) || set.length !== 3 || !set.every((id) => typeof id === 'string')) return null
  if (![cents, regular, left, limit, ends].every((n) => Number.isInteger(n) && (n as number) > 0)) return null
  const deal = { set, cents, regular, left, limit, ends } as Deal
  if (deal.cents >= deal.regular || deal.left > deal.limit || deal.ends * 1000 <= Date.now()) return null
  return deal
}
export const wholeEuro = (cents: number) =>
  '€' + (cents / 100).toLocaleString('nl-NL', { minimumFractionDigits: cents % 100 ? 2 : 0 })
export const endDate = (deal: Deal) =>
  new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', timeZone: 'Europe/Amsterdam' }).format(deal.ends * 1000)
