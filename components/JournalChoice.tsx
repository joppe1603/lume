import Link from 'next/link'
import Image from 'next/image'
import { bySlug, productUrl } from '@/lib/collectie'
import { designFile } from '@/lib/collectie/beeld'
import { studioViews } from '@/lib/collectie/atelier'
import { productData } from '@/lib/collectie/productdata'
import type { Section } from '@/lib/journal'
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
  'waarom-minder-beter-werkt': {
    slug: 'gezicht-lichaam-reiniger',
    label: 'Eén fles voor twee stappen',
    copy: 'Wil je minder flessen in je sporttas? Deze reiniger kun je onder de douche voor je gezicht en je lichaam gebruiken.',
    action: 'Bekijk de reiniger',
    before: 'Herken de overlap',
  },
  'skincare-routine-volgorde': {
    slug: 'olie-naar-melk',
    label: 'De eerste stap in de avond',
    copy: 'Deze reinigingsolie wordt melkachtig zodra je water toevoegt. Je spoelt haar af voordat je een serum of crème aanbrengt.',
    action: 'Bekijk de reinigingsolie',
    before: 'Kijk naar de producten met een eigen instructie',
  },
  'niacinamide-gevoelige-huid': {
    slug: 'gelcreme-niacinamide',
    label: 'Niacinamide op het etiket',
    copy: 'Gebruik je liever één crème dan een apart serum? Bekijk de volledige ingrediëntenlijst van deze gelcrème en vergelijk die met je eigen crème.',
    action: 'Bekijk de gelcrème',
  },
  'zonnebescherming-skincare-routine': {
    slug: 'lichte-dagcreme',
    label: 'Onder je zonnebrand',
    copy: 'Zoek je een lichte crème voor onder je make-up? Breng deze dagcrème aan vóór je aparte zonnebrand.',
    action: 'Bekijk de lichte dagcrème',
  },
  'wat-is-bakuchiol': {
    slug: 'olieserum-retinol-alternatief',
    label: 'Bakuchiol op het etiket',
    copy: 'Bij dit olieserum staat Bakuchiol op de ingrediëntenlijst. Je vindt er ook jojobaolie en teunisbloemolie.',
    action: 'Bekijk het etiket van het olieserum',
  },
  'collageen-stimuleren-huid': {
    slug: 'gezichtscreme-hyaluronzuur',
    label: 'Een voorbeeld van hydratatie',
    copy: 'Deze crème bevat glycerine en natriumhyaluronaat. Beide binden vocht. Dat vertelt je niets over de aanmaak van collageen.',
    action: 'Bekijk de ingrediënten van de crème',
    before: 'Hoe lees je een claim op de verpakking?',
  },
  'hyaluronzuur-serum-gids': {
    slug: 'hydraterend-serum',
    label: 'Serum onder je crème',
    copy: 'Dit vloeibare serum bevat glycerine en natriumhyaluronaat. Bekijk de samenstelling en kies tussen twee verpakkingen van 30 ml.',
    action: 'Bekijk het hydraterende serum',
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
    copy: 'Dit serum bevat extract van Bidens pilosa. Het is een alternatief zonder retinol. Voor de gebruiksfrequentie volg je het eigen etiket.',
    action: 'Bekijk het alternatief',
  },
  'huidverzorging-routine-ochtend-avond': {
    slug: 'gezichtscreme-zonder-parfum',
    label: 'Vóór je zonnebrand',
    copy: 'Wil je ’s ochtends zo min mogelijk lagen? Deze dagcrème bevat al glycerine en natriumhyaluronaat.',
    action: 'Bekijk de crème zonder parfum',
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
  return availablePick(choice, sections)
}

async function availablePick(choice: Choice, sections: Section[]) {
  const product = bySlug.get(choice.slug)
  if (!product) return null
  const catalog = await liveCatalog()
  const { initialId, schema } = productData(product, catalog)
  if (!schema || !initialId) return null
  const { price, size } = catalog.preview[initialId]
  const photo = studioViews(designFile(product, initialId), product.name)[0]?.src
  if (!photo) return null
  const href = productUrl(product)
  const before = choice.before ? sections.findIndex((s) => s.type === 'h2' && s.content === choice.before) : -1
  const amount = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 }).format(price)
  return { ...choice, entityId: schema['@id'], title: product.name, photo, href, before, details: size + ' · €' + amount }
}

export type JournalPick = NonNullable<Awaited<ReturnType<typeof journalChoice>>>

export default function JournalChoice({ pick }: { pick: JournalPick }) {
  return (
    <aside className="reading-serum" aria-label={'MAUYI · ' + pick.title}>
      <Image src={pick.photo} loading="lazy" width={144} height={164}
        sizes="(max-width: 580px) 86px, (max-width: 853px) 128px, (max-width: 1226px) 15vw, 184px" alt={`Verpakking van MAUYI ${pick.title}`} />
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


const creams: Choice[] = [
  { slug: 'gezichtscreme-zonder-parfum', label: 'Lichte laag voor overdag', copy: 'Voor onder je zonnebrand of make-up. Met glycerine en natriumhyaluronaat.', action: 'Bekijk de dagcrème' },
  { slug: 'rijke-creme-zonder-parfum', label: 'Volle textuur', copy: 'Voor wie een vollere crème met glycerine prettig vindt op droge wangen.', action: 'Bekijk de rijke crème' },
  { slug: 'nachtcreme-zonder-parfum', label: 'Laatste stap in de avond', copy: 'Met glycerine en natriumhyaluronaat. Breng aan na het reinigen of over je serum.', action: 'Bekijk de nachtcrème' },
]

export async function drySkinOptions() {
  const rows = await Promise.all(creams.map(choice => availablePick(choice, [])))
  return rows.filter((item): item is JournalPick => item !== null)
}

export function CreamList({ items }: { items: JournalPick[] }) {
  if (!items.length) return null
  return (
    <aside className="reading-creams" aria-label="Crèmes zonder parfum van MAUYI">
      {items.map(item => (
        <Link key={item.slug} href={item.href} prefetch={false}>
          <Image src={item.photo} alt="" width={86} height={108} sizes="86px" />
          <span>
            <small>{item.label}</small>
            <strong>{item.title}</strong>
            <span>{item.copy}</span>
            <b>{item.details}</b>
          </span>
        </Link>
      ))}
      <small>Prijzen inclusief bezorging in Nederland</small>
    </aside>
  )
}
