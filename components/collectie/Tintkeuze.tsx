import type { Choice } from '@/lib/collectie'
import css from './Tintkeuze.module.css'

type Tint = Pick<Choice, 'id' | 'label' | 'swatch'>
type Props = {
  items: Tint[]
  active: Tint
  choose: (id: string) => void
  canBuy: (id: string) => boolean
  settled: boolean
  failed: boolean
}

// Derive the groups from the shade names in this formula. Numbers differ between formulas.
const tones = [
  { suffix: 'Cool', name: 'Koel', caption: 'Koele ondertoon', hue: 'meer roze' },
  { suffix: 'Neutral', name: 'Neutraal', caption: 'Neutrale ondertoon', hue: 'tussen roze en goud' },
  { suffix: 'Warm', name: 'Warm', caption: 'Warme ondertoon', hue: 'meer goud' },
]
const toneOf = (item: Tint) => tones.find((tone) => item.label.endsWith(' ' + tone.suffix))
const numberOf = (item: Tint) => item.label.match(/^\d+\b/)?.[0]

export default function Tintkeuze({ items, active, choose, canBuy, settled, failed }: Props) {
  const tone = toneOf(active)
  const unavailable = (item: Tint) => settled && !canBuy(item.id)
  const status = (item: Tint) =>
    failed ? 'Onbekend' : canBuy(item.id) ? 'Bestelbaar' : settled ? 'Niet bestelbaar' : 'Controleren…'
  return (
    <div className={css.picker}>
      <fieldset className={css.group}>
        <legend className="sr-only">Kies je tint</legend>
        <span className={css.current} aria-live="polite" aria-atomic="true">
          <span>Tint <strong>{active.label}</strong></span>
          <span className={css.status} data-ready={canBuy(active.id)}>{status(active)}</span>
        </span>
        <span className={'mc-swatches ' + css.palette} data-count={items.length}>
          {items.map((item) => (
            <label key={item.id} title={item.label + ' · ' + status(item)}>
              <input
                type="radio"
                name="variant"
                value={item.id}
                aria-label={item.label + ', ' + status(item)}
                checked={item.id === active.id}
                onChange={() => choose(item.id)}
              />
              <span
                aria-hidden="true"
                className={css.colour}
                data-unavailable={unavailable(item)}
                style={{ backgroundColor: item.swatch }}
              />
              <span className={css.number} aria-hidden="true">{numberOf(item) ?? item.label}</span>
            </label>
          ))}
        </span>
      </fieldset>
      {items.some(unavailable) && (
        <small className={css.key}><span aria-hidden="true" /> Alleen te bekijken</small>
      )}
      {tone && (
        <details className={css.guide}>
          <summary><span>{tone.caption}</span><span>Vergelijk tinten</span></summary>
          <dl>
            {tones.map((entry) => {
              const matches = items.filter((item) => toneOf(item) === entry)
              if (!matches.length) return null
              return (
                <div key={entry.suffix}>
                  <dt>{entry.name}</dt>
                  <dd>{entry.hue}</dd>
                  <dd>{matches.map((item) => numberOf(item) ?? item.label).join(' · ')}</dd>
                </div>
              )
            })}
          </dl>
        </details>
      )}
      <small className={css.note}>De tint op je scherm kan afwijken.</small>
    </div>
  )
}
