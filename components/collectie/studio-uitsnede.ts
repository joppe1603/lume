import type { CSSProperties } from 'react'

// Each pair shares one crop, measured across the cap and base on both sides.
// Keep the full variant key. Other sizes and shades may use a different bottle.
type Framing = readonly [scale: number, shiftY: number]

const pump: Framing = [1.35, -1.7]
const flipTop: Framing = [1.44, -4.8]
const framing: Record<string, Framing> = {
  babyshampoo: flipTop,
  droogshampoo: [1.39, -4.4],
  'flexibele-haargel': [1.25, -1.1],
  'glansconditioner-vetiver': flipTop,
  'glansshampoo-vetiver': pump,
  haarspray: [1.37, -0.1],
  'keratine-conditioner': pump,
  'keratine-leave-in': [1.26, 0.4],
  'keratine-shampoo': pump,
  krullenmist: [1.45, -6.6],
  krullenshampoo: pump,
  'leave-in-conditioner': [1.53, -0.9],
  'shampoo-gevoelige-hoofdhuid': pump,
}

export function studioFraming(src?: string): CSSProperties | undefined {
  const key = src && /^\/zelf\/([a-z0-9-]+)-(?:voorzijde|achterzijde)\.jpg$/.exec(src)?.[1]
  if (!key || !Object.prototype.hasOwnProperty.call(framing, key)) return undefined
  const [scale, shiftY] = framing[key]
  return { '--studio-scale': scale, '--studio-y': shiftY + '%' } as CSSProperties
}
