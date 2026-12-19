import type { Product } from '@/lib/collectie'
import { variantRows, type VariantRow } from '@/lib/collectie/uitvoeringen'
import { liveCatalog } from '@/lib/live-catalog'
import { jellyStatus } from '@/lib/jelly-service'
import styles from './Uitvoeringen.module.css'

const copy: Record<string, { anchor: string; heading: string; hint: string; first: string }> = {
  'make-up': {
    anchor: 'Alle tinten',
    heading: 'Kies je tint',
    hint: 'Tint 05 is neutraal bij foundation en koel bij concealer. Kijk daarom ook naar de kleurnaam. Schermkleuren zijn een indicatie.',
    first: 'foundation-peptiden',
  },
  gezicht: {
    anchor: 'Formaten en sets',
    heading: 'Welk formaat zoek je?',
    hint: 'Een kleine flacon voor in je toilettas of een grotere voor thuis? Bekijk per product welke formaten en verpakkingen er zijn.',
    first: 'dagcreme',
  },
  lichaam: {
    anchor: 'Geuren en verpakkingen',
    heading: 'Kies je geur of fles',
    hint: 'Bij handcrème en lichaamsserum kun je de geuren op elkaar afstemmen. Bij de hand- en douchegel zie je per geur welke fles erbij hoort.',
    first: 'hand-en-bodywash',
  },
  huis: {
    anchor: 'Kies een geur',
    heading: 'Welke geurkaars past bij je?',
    hint: 'Mos ruikt groen en aards. Kies heide of veldbloemen voor een bloemig accent. Elke geurkaars weegt 87 g.',
    first: 'geurkaars-sojawas',
  },
}

export async function categoryChoices(group: string, products: Product[]) {
  const section = copy[group]
  if (!section || !products.length) return
  const [catalog, status] = await Promise.all([liveCatalog(), jellyStatus()])
  const rows = variantRows(products, catalog, status.offers)
  if (!rows.length) return
  const first = rows.find(row => row.slug === section.first) ?? rows[0]
  return { ...section, rows: [first, ...rows.filter(r => r !== first)] }
}

function Choices({ row }: { row: VariantRow }) {
  return (
    <ul className={styles.choices}>
      {row.links.map(({ href, label, swatch }) => {
        const [title, detail] = swatch
          ? label.split(/ (?=Warm$|Neutral$|Cool$)/)
          : label.split(' · ')
        return (
          <li key={href}>
            <a href={href} aria-label={[title, detail, row.name].filter(Boolean).join(' ')}>
              {swatch && <i aria-hidden="true" style={{ backgroundColor: swatch }} />}
              <span>{title}{detail && <small>{detail}</small>}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function Uitvoeringen({ data }: {
  data: NonNullable<Awaited<ReturnType<typeof categoryChoices>>>
}) {
  return (
    <section className={styles.section} aria-labelledby="uitvoeringen" id="uitvoeringen-blok">
      <div>
        <h2 id="uitvoeringen">{data.heading}</h2>
        <p>{data.hint}</p>
      </div>
      <div>
        {data.rows.map((row, i) => (
          <details key={row.slug} open={i === 0}>
            <summary>{row.name} <span>({row.links.length})</span></summary>
            <Choices row={row} />
          </details>
        ))}
      </div>
    </section>
  )
}
