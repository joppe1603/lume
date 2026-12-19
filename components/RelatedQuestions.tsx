import styles from './RelatedQuestions.module.css'

type LinkGroup = [string, ...[string, string][]]
const related: Record<string, LinkGroup[]> = {
  'huidverzorging-routine-ochtend-avond': [[
    'Waar passen je producten in de routine?',
    ['Eerst toner of serum?', '/journal/skincare-routine-volgorde#vraag-toner-volgorde'],
    ['Zo breng je een serum aan', '/journal/skincare-routine-volgorde#vraag-serum-gebruik'],
    ['Gebruik je serum voor of na je dagcrème?', '/hyaluronzuur-serum/serum-of-creme#vraag-serum-eerst'],
    ['Wat is een moisturizer?', '/journal/droge-huid-routine-verzorging#vraag-moisturizer'],
    ['Hoe vaak kun je niacinamide gebruiken?', '/journal/niacinamide-gevoelige-huid#vraag-niacinamide-frequentie'],
    ['De volgorde van zonnebrand en make-up', '/journal/zonnebescherming-skincare-routine#vraag-spf-volgorde'],
  ]],
  'met-niacinamide': [
    [
      'Niacinamide, crème en gevoelige huid',
      ['Waarmee combineer je een niacinamideserum?', '/journal/niacinamide-serum-gids#vraag-niacinamide-combineren'],
      ['Hoe vaak gebruik je niacinamide?', '/journal/niacinamide-gevoelige-huid#vraag-niacinamide-frequentie'],
      ['Hoe breng je een serum aan onder je crème?', '/journal/skincare-routine-volgorde#vraag-serum-gebruik'],
      ['Kan niacinamide poriën minder laten opvallen?', '/journal/porieen-verkleinen-tips#vraag-niacinamide-porien'],
      ['Wat als je huid snel prikt?', '/journal/huidbarriere-herstellen#vraag-barriere-serum'],
      ['Hyaluronzuur en zwangerschap', '/journal/bakuchiol-zwangerschap#vraag-zwangerschap-hyaluronzuur'],
    ],
    [
      'Als je ook vitamine C of retinol gebruikt',
      ['Niacinamide en vitamine C in dezelfde routine', '/journal/niacinamide-serum-gids#vraag-vitamine-c-niacinamide'],
      ['Eerst vitamine C of hyaluronzuur?', '/hyaluronzuur-serum/ochtend-of-avond#vraag-vitamine-c-hyaluron'],
      ['Wat kun je beter niet tegelijk proberen met vitamine C?', '/journal/vitamine-c-serum-gids#vraag-vitamine-c-combineren'],
      ['Wat kun je beter niet combineren met retinol?', '/journal/retinol-niacinamide-samen-gebruiken#vraag-retinol-combineren'],
    ],
  ],
  'ochtend-of-avond': [[
    'Hoe plan je je avondroutine?',
    ['Rustig beginnen met retinol', '/journal/retinol-beginners-gids#vraag-retinol-avond'],
    ['Hyaluronzuur en retinol verdelen over de dag', '/hyaluronzuur-serum/met-retinol#vraag-retinol-hyaluron-volgorde'],
  ]],
  'serum-of-creme': [[
    'Wat voor crème heb je nodig?',
    ['Wat betekent moisturizer?', '/journal/droge-huid-routine-verzorging#vraag-moisturizer'],
    ['Eén crème voor ochtend en avond', '/journal/huidverzorging-routine-ochtend-avond#vraag-creme-ochtend-avond'],
  ]],
  'acne-littekens-verminderen': [[
    'Als je ook nog puistjes hebt',
    ['Verzorging naast een acnebehandeling', '/journal/skincare-routine-volgorde#vraag-volgorde-acne'],
    ['Het verschil tussen een retinolserum en een geneesmiddel', '/journal/retinol-bijwerkingen-gevoelige-huid#vraag-retinol-acne'],
  ]],
  'bakuchiol-vs-retinol': [[
    'Wat zit er in je serum?',
    ['Wat is bakuchiol?', '/journal/wat-is-bakuchiol#vraag-bakuchiol-werking'],
    ['Zo herken je bakuchiol op het etiket', '/journal/wat-is-bakuchiol#vraag-bakuchiol-etiket'],
  ]],
}

export default function RelatedQuestions({ slug }: { slug: string }) {
  const groups = related[slug]
  if (!groups) return null
  return (
    <nav aria-label="Verdieping bij de veelgestelde vragen" className={styles.questions}>
      {groups.map(([label, ...links]) => (
        <details key={label}>
          <summary>{label}</summary>
          {links.map(([title, href]) => <a key={href} href={href}>{title}</a>)}
        </details>
      ))}
    </nav>
  )
}
