import { NextResponse } from 'next/server'
// Old clients cannot submit their cached Reset basket to the Jelly Serum checkout.
export async function POST() {
  return NextResponse.json({error:'Deze winkelmand hoort bij het eerdere assortiment. Ga via het Jelly Serum naar de WooCommerce-winkel.', productUrl:'/products/jelly-serum'}, {status:410})
}
