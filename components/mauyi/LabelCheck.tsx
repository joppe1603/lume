'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { JELLY_INCI } from '@/lib/jelly'
import { companionInci } from '@/lib/companion-inci'
import { readLabel } from '@/lib/read-label'
import { countStep } from '@/lib/jelly-flow'
import './label-check.css'

const examples = [
  ['Jelly Serum', JELLY_INCI],
  ['Dagcrème', companionInci.cream],
  ['Reinigingsmelk', companionInci.milk],
] as const

export default function LabelCheck() {
  const [content, setContent] = useState('')
  const [result, setResult] = useState<ReturnType<typeof readLabel> | null>(null)
  const [example, setExample] = useState('')
  const area = useRef<HTMLTextAreaElement>(null)
  function change(value: string) {
    setContent(value)
    setResult(null)
    setExample('')
  }
  function check(value: string, who = '') {
    if (!value.trim()) {
      area.current?.focus()
      return
    }
    setContent(value)
    setExample(who)
    setResult(readLabel(value))
    countStep('label')
  }
  const number = result?.reduce((n, g) => n + g.labels.length, 0) ?? 0
  return (
    <section id="etiketcheck" aria-labelledby="check-label" className="label-check" data-private>
      <h2 id="check-label">Wat staat er op je etiket?</h2>
      <div className="label-panel">
        <p>
          Plak de ingrediënten van je eigen crème of serum. Kijk welke namen voor hyaluronzuur, parfum en
          andere stoffen we herkennen.
        </p>
        <div className="label-examples" role="group" aria-label="Voorbeeld van MAUYI">
          <span>Probeer een voorbeeld</span>
          {examples.map(([name, inci]) => (
            <button
              type="button"
              key={name}
              onClick={() => check(inci, name)}
              aria-pressed={name === example}
            >
              {name}
            </button>
          ))}
        </div>
        <label htmlFor="inci-input">Ingrediëntenlijst (INCI)</label>
        <textarea
          id="inci-input"
          ref={area}
          value={content}
          maxLength={6000}
          rows={4}
          spellCheck={false}
          autoCorrect="off"
          autoComplete="off"
          autoCapitalize="none"
          placeholder="Aqua, Glycerin, Sodium Hyaluronate…"
          aria-describedby="label-hint"
          onChange={(event) => change(event.currentTarget.value)}
        />
        <p id="label-hint" className="label-help">
          Scheid namen met een komma of een nieuwe regel. Je lijst blijft in deze browser.
        </p>
        <div className="label-tools">
          <button
            type="button"
            className="action"
            disabled={!content.trim()}
            onClick={() => check(content, example)}
          >
            Lees mijn etiket
          </button>
          {content && (
            <button
              type="button"
              className="text-link"
              onClick={() => {
                change('')
                area.current?.focus()
              }}
            >
              Wis lijst
            </button>
          )}
        </div>
        <div role="status" aria-atomic="true" className="label-status">
          {result && (
            <div className="label-result">
              <p>
                <strong>{example ? 'MAUYI ' + example : 'Jouw etiket'}</strong> ·{' '}
                {number === 0
                  ? 'Geen van de gezochte namen gevonden'
                  : number === 1
                    ? '1 naam herkend'
                    : number + ' namen herkend'}
              </p>
              {number > 0 && (
                <dl>
                  {result.map((g) => (
                    <div key={g.name}>
                      <dt>{g.name}</dt>
                      <dd>{g.labels.join(', ')}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="label-help">
                Deze check herkent een beperkte lijst met namen. Een ontbrekende naam zegt niets over de
                veiligheid of het ontbreken van geurstoffen. Controleer altijd de verpakking.
              </p>
              <div className="label-links">
                <Link prefetch={false} className="text-link" href="/hyaluronzuur-serum#vergelijken">
                  Vergelijk acht formules
                </Link>
                {example === 'Dagcrème' ? (
                  <Link prefetch={false} className="text-link" href="/products/dagcreme#ingredienten">
                    Bekijk de dagcrème
                  </Link>
                ) : example === 'Reinigingsmelk' ? (
                  <Link prefetch={false} className="text-link" href="/products/reinigingsmelk#ingredienten">
                    Bekijk de reinigingsmelk
                  </Link>
                ) : (
                  <Link prefetch={false} className="text-link" href="/products/jelly-serum#formule">
                    Bekijk het Jelly Serum
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
        <details>
          <summary>Welke namen zoekt de check?</summary>
          <p>
            Onder meer Hyaluronic Acid, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate, Glycerin, Sodium PCA,
            Alcohol en Alcohol Denat. Een naam als Cetearyl Alcohol is een andere vermelding en telt hier niet
            mee.
          </p>
          <p>
            Ook kijken we naar Parfum, Fragrance, Aroma, patchoeli-olie en een aantal apart vermelde
            geurstoffen, zoals Linalool en Limonene. De check bepaalt geen gehaltes en beoordeelt geen
            allergieën.
          </p>
          <a
            className="text-link"
            href="https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-products-specific-topics/fragrance-allergens-labelling_en"
            rel="noopener noreferrer"
            target="_blank"
          >
            Uitleg van de Europese Commissie
          </a>
        </details>
      </div>
    </section>
  )
}
