import Link from 'next/link'
import Image from 'next/image'
import { liveCatalog } from '@/lib/live-catalog'
import { bySlug } from '@/lib/collectie'
import { designFile } from '@/lib/collectie/beeld'
import RoutineSwitch from './RoutineSwitch'
import css from './ArticlePick.module.css'

const picks = {
  evening: ['retinol-alternatief-serum','retinol-alternative-serum','Serum met retinolalternatief','Met Bidens pilosa, zonder retinol'],
  hydration: ['hydraterend-serum','hydrating-serum-2','Hydraterend serum','Met glycerine en hyaluronzuur'],
  gel: ['hyaluron-gel','double-hydration-boost-gel','Hyalurongel','Lichte gel met aloë vera en witte thee'],
} as const

export function RoutinePick() {
  return <RoutineSwitch morningCard={<ArticlePick kind="gel" />} eveningCard={<ArticlePick kind="evening" />} />
}

export default async function ArticlePick({ kind }: { kind: keyof typeof picks }) {
  const [slug, variant, name, note] = picks[kind]
  const product = bySlug.get(slug)
  if (!product?.options.some(option => option.id === variant && !option.incomplete)) return null

  // Share the server's WooCommerce snapshot. Never show a preview-only price.
  const { preview, prices } = await liveCatalog()
  const item = preview[variant]
  const details = item && prices[variant] === item.price
    ? ' · ' + item.size + ' · €' + item.price.toLocaleString('nl-NL')
    : ''
  const href = '/products/' + slug + (product.options.length > 1 ? '?variant=' + encodeURIComponent(variant) : '')
  return (
    <Link className={css.pick} prefetch={false} href={href}>
      <Image src={designFile(product, variant)} width={72} height={92} alt="" unoptimized />
      <span>
        <strong>{name}</strong>
        <small>{note}</small>
        <b>Bekijk {kind === 'gel' ? 'gel' : 'serum'}{details}</b>
      </span>
    </Link>
  )
}
