import lists from './inci.json'
import { bySlug, type Choice } from './index'

// Volledige lijsten per uitvoering, op 25 december 2026 overgenomen uit de productgegevens van Selfnamed.
const all: Partial<Record<string, string>> = lists
const names = new Map(Array.from(bySlug.values()).flatMap(p => p.options.map(o => [o.id, {
  name: p.name,
  detail: p.options.length > 1 ? o.label : '',
}] as const)))

export type FullList = { id: string; title: string; text: string }

// Een set toont de lijst van elk onderdeel. Ontbreekt er één, dan tonen we geen halve set.
export function fullLists(option: Choice): FullList[] {
  if (all[option.id]) return [{ id: option.id, title: '', text: all[option.id]! }]
  const parts = Array.from(new Set(option.parts || []))
  if (!parts.length || parts.some(id => !all[id] || !names.has(id))) return []
  return parts.map(id => {
    const { name, detail } = names.get(id)!
    return { id, title: [name, detail].filter(Boolean).join(' · '), text: all[id]! }
  })
}
