import type { Choice } from './index'

// Preserve the wording customers see on the selector and in the product feed.
export function optionDetails(option: Choice) {
  const parts = option.label.split(' · ')
  const bottle = parts.find(part => /fles|verpakking|pomp/i.test(part))
  const scent = option.swatch ? undefined : parts.find(part => part !== bottle && !/^\d+\s*(ml|g)$/i.test(part))
  return { bottle, scent }
}
