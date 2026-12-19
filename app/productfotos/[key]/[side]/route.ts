import { packPhoto } from '@/lib/product-photo'

export async function GET(_: Request, { params }: { params: { key: string; side: string } }) {
  const side = /^([012])\.jpg$/.exec(params.side)
  if (!side) return new Response(null, { status: 404 })
  return packPhoto(params.key, side[1])
}
