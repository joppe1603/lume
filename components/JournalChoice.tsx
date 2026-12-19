import Link from 'next/link'
import { bySlug, productUrl } from '@/lib/collectie'
import { designFile } from '@/lib/collectie/beeld'
import { studioViews } from '@/lib/collectie/atelier'
import { productData } from '@/lib/collectie/productdata'
import type { Section } from '@/lib/journal'
import { JELLY_PRICE } from '@/lib/jelly'
import { liveCatalog } from '@/lib/live-catalog'

type Choice = {
  slug: string
  label: string
  copy: string
  action: string
  before?: string
}

// Leave optional makeup and comparisons after the full article, including sources.
const choices: Record<string, Choice> = {
  'hyaluronzuur-serum-gids': {
    slug: 'jelly-serum',
    label: 'Op het etiket',
    copy: 'In deze gel vind je Sodium Hyaluronate en Hydrolyzed Hyaluronic Acid. De formule bevat parfum.',
    action: 'Bekijk Jelly Serum',
    before: 'Heb je ook een serum nodig als je crème al hyaluronzuur bevat?',
  },
  'huidbarriere-herstellen': {
    slug: 'nachtcreme-zonder-parfum',
    label: 'Voor de avond',
    copy: 'Zoek je een crème zonder parfum? Op de ingrediëntenlijst van deze nachtcrème vind je onder meer glycerine.',
    action: 'Bekijk de nachtcrème',
  },
  'acne-littekens-verminderen': {
    slug: 'concealer',
    label: 'Optioneel · Make-up',
    copy: 'Wil je een klein kleurverschil tijdelijk camoufleren? Vergelijk de tinten en ondertonen van de concealer.',
    action: 'Vergelijk concealertinten',
  },
  'retinol-beginners-gids': {
    slug: 'retinol-alternatief-serum',
    label: 'Een andere formule',
    copy: 'Zoek je een alternatief voor retinol? Dit serum bevat een extract van de plant Bidens pilosa.',
    action: 'Bekijk het alternatief',
  },
  'huidverzorging-routine-ochtend-avond': {
    slug: 'jelly-serum',
    label: 'Stap 2 · Na het reinigen',
    copy: 'Een dunne laag onder je crème. Met hyaluronzuur en glycerine. Bevat parfum.',
    action: 'Bekijk Jelly Serum',
    before: 'Welke stap komt vóór je make-up?',
  },
  'pigmentvlekken-verminderen-serum': {
    slug: 'cc-stick-ceramiden',
    label: 'Optioneel · Make-up',
    copy: 'Wil je een getinte basis in stickvorm? Vergelijk de kleuren van de CC-stick met ceramiden.',
    action: 'Bekijk de CC-tinten',
  },
  'vitamine-c-serum-gids': {
    slug: 'vitamine-c-serum',
    label: 'Op het etiket',
    copy: 'De vorm van vitamine C in dit serum herken je aan de naam Ascorbyl Glucoside.',
    action: 'Bekijk het vitamine C-serum',
    before: 'Wat komt eerst?',
  },
  'niacinamide-serum-gids': {
    slug: 'niacinamide-exosomen-serum',
    label: 'Vóór je crème',
    copy: 'Wil je je eigen dagcrème houden en niacinamide apart doseren? Dan kun je voor een los serum kiezen.',
    action: 'Bekijk het niacinamideserum',
    before: 'Wat zegt een percentage?',
  },
  'droge-huid-routine-verzorging': {
    slug: 'rijke-creme-zonder-parfum',
    label: 'Na het wassen',
    copy: 'Een volle crème met glycerine voor wie liever een rijke textuur zonder toegevoegd parfum gebruikt.',
    action: 'Bekijk de rijke crème',
    before: 'Heb je een serum nodig?',
  },
  'bakuchiol-vs-retinol': {
    slug: 'olieserum-retinol-alternatief',
    label: 'Bakuchiol in een olie',
    copy: 'Dit olieserum combineert bakuchiol met jojobaolie en teunisbloemolie. Het onderzoek in de gids ging over crèmes.',
    action: 'Bekijk het olieserum',
  },
}

export async function journalChoice(slug: string, sections: Section[]) {
  if (!Object.hasOwn(choices, slug)) return null
  const choice = choices[slug]
  const product = bySlug.get(choice.slug)
  if (!product) return null
  const catalog = await liveCatalog()
  const { initialId, schema } = productData(product, catalog)
  if (!schema || !initialId) return null
  const { price, size } = catalog.preview[initialId]
  const jelly = choice.slug === 'jelly-serum'
  if (jelly && price !== JELLY_PRICE) return null
  const photo = jelly ? '/jelly/flacon-en-doos.webp' : studioViews(designFile(product, initialId), product.name)[0]?.src
  if (!photo) return null
  const href = productUrl(product) + (jelly ? '?via=' + encodeURIComponent(slug) + '#verkrijgbaar' : '')
  const before = choice.before ? sections.findIndex((s) => s.type === 'h2' && s.content === choice.before) : -1
  const amount = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 }).format(price)
  return { ...choice, title: product.name, photo, href, before, details: size + ' · €' + amount }
}

export type JournalPick = NonNullable<Awaited<ReturnType<typeof journalChoice>>>

export default function JournalChoice({ pick }: { pick: JournalPick }) {
  return (
    <aside className="reading-serum" aria-label={'MAUYI · ' + pick.title}>
      <img src={pick.photo} loading="lazy" decoding="async" width="144" height="164" alt={`Verpakking van MAUYI ${pick.title}`} />
      <div>
        <span>{pick.label}</span>
        <strong>{pick.title}</strong>
        <p>{pick.copy}</p>
        <p>{pick.details} inclusief bezorging in Nederland</p>
        <Link className="action" href={pick.href} prefetch={false}>{pick.action}</Link>
      </div>
    </aside>
  )
}
