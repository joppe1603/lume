import Link from 'next/link'
import { HUB_URL, guides } from '@/lib/seo-pages'

type Step = [string, string, string, string]
const nextStep: Record<string, Step> = {
  'parfumvrij-of-geurloos': [
    'Welke crème past bij je avondroutine?',
    'Vergelijk de textuur en ingrediënten van de drie crèmes als je een andere crème voor de nacht zoekt.',
    '/shop/gezicht/zonder-parfum', 'Bekijk de drie crèmes',
  ],
  'leave-in-of-conditioner': [
    'Liever alleen de twee stappen onder de douche?',
    'Bekijk wat je voor de keratineshampoo en de uitspoelbare conditioner samen betaalt.',
    '/routine/duos#keratine', 'Bekijk het keratineduo',
  ],
  'bakuchiol-vs-retinol': [
    'Waar staat bakuchiol op het etiket?',
    'Vergelijk een olie met jojoba en een olieserum met bakuchiol. Bij iedere flacon zie je welke ingrediënten erin zitten.',
    '/shop/gezicht/gezichtsolie#vergelijken', 'Vergelijk gezichtsolie',
  ],
  'wat-is-bakuchiol': [
    'Van de plant naar de flacon',
    'Bekijk het olieserum met bakuchiol naast het serum met Bidens pilosa. Zo zie je welk plantenextract in welke flacon zit.',
    '/shop/gezicht/retinol-alternatieven#vergelijken', 'Vergelijk olie en serum',
  ],
  'vitamine-c-serum-gids': [
    'Losse zakjes of een flacon?',
    'Leg vijf sachets van 2 ml naast de flacon met vitamine C-serum. Bekijk het prijsverschil per verpakking en per 100 ml.',
    '/shop/gezicht/serums#vergelijk-mini-vitamine-c', 'Vergelijk de formaten',
  ],
  'skincare-routine-volgorde': [
    'Wat komt er op jouw plank?',
    'Kies eerst de stap waarvoor je iets zoekt. Je kunt je eigen reiniger of crème gewoon blijven gebruiken.',
    '/shop/gezicht#keuzehulpen', 'Kies een stap',
  ],
  'droge-huid-routine-verzorging': [
    'Een lichte of juist een volle crème?',
    'Vergelijk crèmes op textuur, parfum en inhoud. Ook als je overdag liever een andere crème gebruikt dan ’s avonds.',
    '/shop/gezicht/gezichtscremes#vergelijken', 'Vergelijk gezichtscrèmes',
  ],
  'waarom-minder-beter-werkt': [
    'Wat zit er in twee flacons tegelijk?',
    'Kijk of er hyaluronzuur in je crème zit. Plak daarna de ingrediënten van je serum in de etiketcheck.',
    '/ingredients#etiketcheck', 'Bekijk de etiketcheck',
  ],
  'collageen-stimuleren-huid': [
    'Hoe lees je de ingrediëntenlijst?',
    'Bekijk aan de hand van één etiket welke rol glycerine, hyaluronzuur en andere stoffen in een gel spelen.',
    '/ingredients', 'Lees over ingrediënten',
  ],
  'zonnebescherming-skincare-routine': [
    'En aan het eind van de dag?',
    'Kies een reiniger voor het verwijderen van je verzorging en make-up. Vergelijk een melk met een olie die je afspoelt.',
    '/shop/gezicht/reiniging#vergelijken', 'Vergelijk gezichtsreinigers',
  ],
}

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
  if (Object.hasOwn(nextStep, slug)) {
    const [title, text, href, action] = nextStep[slug]
    return (
      <aside className="reading-bridge">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="action action-outline" href={href} prefetch={false}>{action}</Link>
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
      <p>{guide ? guide.answer : 'Vergelijk de producten op formule, textuur en geur.'}</p>
      <div className="action-row">
        <Link className="action action-outline" href={href}>
          Lees de gids
        </Link>
        <Link className="text-link" href="/serumtest">
          Kies je gezichtsserum
        </Link>
      </div>
    </aside>
  )
}
