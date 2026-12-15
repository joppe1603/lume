import { PACKS, type JellyPack, type JellyExtras } from './jelly'

export type Offers = Partial<Record<`${JellyPack}-${JellyExtras}`, boolean>>
export function readAvailability(data: unknown) {
  const d = data as { sales?: boolean; withdrawals?: boolean; reminders?: boolean; offers?: Offers } | null
  const sales = d?.sales === true && d.offers?.['single-none'] === true
  const offers: Offers = {}
  for (const pack of PACKS)
    for (const extra of ['none', 'milk', 'cream', 'both'] as const) {
      const k = `${pack}-${extra}` as const
      offers[k] = sales && d?.offers?.[k] === true
    }
  return {
    sales,
    offers,
    reminders: sales && d?.reminders === true,
    withdrawals: sales || d?.withdrawals === true,
  }
}

export function canOrder(offers: Offers | undefined, pack: JellyPack, extras: JellyExtras) {
  return offers?.[(pack + '-' + extras) as keyof Offers] === true
}
