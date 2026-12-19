// Standard NL parcel. Selfnamed prepares a normal order in two business days.
// For the Netherlands allow four further business days from the carrier handoff.
const days = (days: number) => ({
  '@type': 'QuantitativeValue', minValue: days, maxValue: days, unitCode: 'DAY',
})

export const dutchOfferPolicy = {
  shippingDetails: {
    '@type': 'OfferShippingDetails',
    shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'EUR' },
    shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'NL' },
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: days(2),
      transitTime: days(4),
    },
  },
  hasMerchantReturnPolicy: {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'NL',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 14,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
  },
}
