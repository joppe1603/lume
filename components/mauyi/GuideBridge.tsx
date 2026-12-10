import Link from 'next/link'
import { HUB_URL, guides } from '@/lib/seo-pages'
import { Arrow } from './icons'

/** Sends readers of older Journal articles to the closest hyaluronic guide, so their traffic reaches the product route. */
const rules: [RegExp, string][] = [
  [/retinol|bakuchiol/, 'met-retinol'],
  [/niacinamide/, 'met-niacinamide'],
  [/droge|vochtarm/, 'droge-huid'],
  [/volgorde|routine|opbouwen/, 'skincare-volgorde'],
  [/vitamine-?c|spf|zon/, 'ochtend-of-avond'],
  [/porie|acne|puist|vet/, 'vette-huid'],
  [/hyaluron/, 'wat-doet-hyaluronzuur'],
]

export default function GuideBridge({ slug }: { slug: string }) {
  const match = rules.find(([re]) => re.test(slug))
  const guide = guides.find(g => g.slug === match?.[1])
  const href = guide ? `${HUB_URL}/${guide.slug}` : HUB_URL
  const title = guide ? `${guide.title} ${guide.accent}` : 'Hyaluronzuur serum: zo kies je er een'
  return <aside className="mx-bridge">
    <p className="mx-kicker">Verder in je routine</p>
    <Link href={href + '?via=journal-' + slug}><strong>{title}</strong><span>{guide ? guide.answer.split('. ')[0] + '.' : 'Waar je op let en acht producten eerlijk vergeleken.'}</span><Arrow/></Link>
    <Link className="mx-link" href={'/serumtest?via=journal-' + slug}>Of doe de serumtest: past een hyaluronzuur-gel bij jou?</Link>
  </aside>
}
