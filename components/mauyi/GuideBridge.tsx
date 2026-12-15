import Link from 'next/link'
import { HUB_URL, guides } from '@/lib/seo-pages'

const rules: [RegExp, string][] = [
  [/retinol|bakuchiol/, 'met-retinol'],
  [/niacinamide/, 'met-niacinamide'],
  [/droge|vochtarm|barriere/, 'vochtarme-huid'],
  [/volgorde|routine|opbouwen|vitamine-?c|spf|zon/, 'ochtend-of-avond'],
  [/porie|acne|puist|vet/, 'vette-huid'],
]

export default function GuideBridge({ slug }: { slug: string }) {
  if (/zwangerschap|littekens|bijwerkingen|pigmentvlekken/.test(slug)) {
    return (
      <aside className="reading-bridge">
        <h2>Je dagelijkse verzorging</h2>
        <p>Lees welke stappen bij elkaar passen en waar je bij een gevoelige huid op kunt letten.</p>
        <Link className="text-link" href="/journal/waarom-minder-beter-werkt">
          Lees over een korte routine
        </Link>
      </aside>
    )
  }
  const match = rules.find(([re]) => re.test(slug))
  const guide = guides.find((g) => g.slug === match?.[1])
  const href = guide ? HUB_URL + '/' + guide.slug : HUB_URL
  const title = guide ? guide.title + ' ' + guide.accent : 'Een serum met hyaluronzuur kiezen'
  return (
    <aside className="reading-bridge">
      <h2>{title}</h2>
      <p>{guide ? guide.answer : 'Vergelijk acht producten op formule, textuur en geur.'}</p>
      <div className="action-row">
        <Link className="action action-outline" href={href + '?via=journal-' + slug}>
          Lees de gids
        </Link>
        <Link className="text-link" href={'/serumtest?via=journal-' + slug}>
          Doe de serumtest
        </Link>
      </div>
    </aside>
  )
}
