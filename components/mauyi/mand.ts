export type RequestItem = { ma_variant: string; ma_add?: string } | { pack: string; extras: string } | { set: string[]; cents: number; deal?: boolean }
export type CartAction = { item?: RequestItem; direct?: HTMLFormElement; onReturn?: () => void; summary?: string }
export const cartEvent = 'ma:open-cart'

export function showCart(detail: CartAction = {}) {
  const request = new CustomEvent<CartAction>(cartEvent, { detail, cancelable: true })
  return !window.dispatchEvent(request)
}
