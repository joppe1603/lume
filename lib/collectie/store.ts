import { departments, groupItems } from './index'
import prices from './keuzeprijzen.json'

export const hasOffer = (p: { options: readonly {id: string}[] }) =>
  p.options.some(o => Object.hasOwn(prices, o.id))
export const storeDepartments = departments.filter(g => groupItems(g).some(hasOffer))
