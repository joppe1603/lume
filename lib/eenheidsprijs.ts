// Feed, visible prices and structured data share the quantity of the complete
// offer. Only like-for-like units may be combined. Never add unlike cosmetics.
export function packageMeasure(size: string) {
  const match = /^(?:(\d+) × )?(\d+) (ml|g|paar|maskers)$/.exec(size.trim())
  if (!match) return null
  const amount = Number(match[1] || 1) * Number(match[2])
  if (!Number.isSafeInteger(amount) || amount <= 0) return null
  if (match[3] === 'paar' || match[3] === 'maskers') {
    return { amount, unit: 'ct', base: 1, label: match[3] === 'paar' ? 'paar' : 'masker' }
  }
  return { amount, unit: match[3], base: 100, label: '100 ' + match[3] }
}

const formatter = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function unitPriceText(price: number, size: string) {
  const m = packageMeasure(size)
  if (!m || !Number.isFinite(price) || price <= 0) return ''
  return '€' + formatter.format((price * m.base) / m.amount) + ' per ' + m.label
}

export function unitPriceSchema(price: number, size: string) {
  const m = packageMeasure(size)
  if (!m || !Number.isFinite(price) || price <= 0) return {}
  return {
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price,
      priceCurrency: 'EUR',
      referenceQuantity: {
        '@type': 'QuantitativeValue',
        value: m.amount,
        unitCode: m.unit,
        valueReference: { '@type': 'QuantitativeValue', value: m.base, unitCode: m.unit },
      },
    },
  }
}
