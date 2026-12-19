'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { serumChoice } from '@/lib/serumkeuze'
import { Check } from './icons'
import RoutineCard from './RoutineCard'
import { countStep } from '@/lib/jelly-flow'
import './quiz.css'

const questions = [
  {
    id: 'feel',
    title: 'Hoe voelt je huid aan het einde van de dag?',
    image: '/editorial-skin.jpg',
    choices: [
      ['tight', 'Droog of trekkerig'],
      ['mixed', 'Droge wangen en een glimmende T-zone'],
      ['oily', 'Mijn hele gezicht glimt'],
      ['fine', 'Comfortabel zoals het is'],
    ],
  },
  {
    id: 'scent',
    title: 'Wil je geur in je verzorging?',
    image: '/editorial-ingredienten.jpg',
    choices: [
      ['ok', 'Ja, of het maakt me niet uit'],
      ['avoid', 'Ik gebruik graag parfumvrije producten'],
      ['sensitive', 'Mijn huid reageert soms op geurstoffen'],
    ],
  },
  {
    id: 'now',
    title: 'Wat gebruik je op dit moment?',
    image: '/journal-skincare-volgorde.jpg',
    choices: [
      ['basic', 'Alleen een reiniger, of helemaal niets'],
      ['cream', 'Een reiniger en een crème'],
      ['serum', 'Ook een hydraterend serum'],
      ['actives', 'Ook een product met retinol of vitamine C'],
    ],
  },
  {
    id: 'texture',
    title: 'Welke textuur pak je het liefst?',
    image: '/editorial-texture.jpg',
    choices: [
      ['light', 'Een lichte gel onder mijn crème'],
      ['rich', 'Een volle, romige crème'],
      ['any', 'Ik sta open voor allebei'],
    ],
  },
]

type Answers = Record<string, string>

export default function SerumTest() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const focusNext = useRef(false)
  const question = questions[step]
  const result = !question ? serumChoice(answers) : null

  useEffect(() => {
    if (!focusNext.current) return
    const node = heading.current
    node?.focus({ preventScroll: true })
    if (node && node.getBoundingClientRect().top < 115) {
      node.closest('.quiz-panel')?.scrollIntoView({ block: 'start' })
    }
    focusNext.current = false
  }, [step])

  function go(index: number) {
    if (index === questions.length) countStep('quiz')
    focusNext.current = true
    setStep(index)
  }

  return (
    <section className="quiz" aria-label="Keuzehulp voor gezichtsserums">
      <figure>
        <Image
          key={step}
          src={question?.image || result?.image || '/editorial-texture.jpg'}
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 45vw"
          priority={step === 0}
        />
      </figure>
      <div className="quiz-panel">
        <div className="quiz-count">
          <span>Kies je gezichtsserum</span>
          <span>{question ? 'Vraag ' + (step + 1) + ' van ' + questions.length : 'Jouw uitslag'}</span>
        </div>
        <div
          className="quiz-progress"
          role="progressbar"
          aria-label="Beantwoorde vragen"
          aria-valuenow={step}
          aria-valuemin={0}
          aria-valuemax={questions.length}
        >
          <span style={{ width: (100 * step) / questions.length + '%' }} />
        </div>
        <div className="quiz-item" key={step} data-private>
          <h1 ref={heading} tabIndex={-1}>
            {question?.title || result?.title}
          </h1>
          {question && (
            <>
              <div className="quiz-options" data-private>
                {question.choices.map(([value, name]) => (
                  <button
                    type="button"
                    key={value}
                    aria-pressed={answers[question.id] === value}
                    onClick={() => {
                      setAnswers((previous) => ({ ...previous, [question.id]: value }))
                      go(step + 1)
                    }}
                  >
                    {name}
                    {answers[question.id] === value && <Check size={18} />}
                  </button>
                ))}
              </div>
              {step === 0 && (
                <p className="quiz-help">
                  Kies één antwoord per vraag. Je krijgt direct advies en een routinekaart, zonder
                  e-mailadres.
                </p>
              )}
            </>
          )}
          {result && (
            <div className="quiz-outcome">
              <p>{result.intro}</p>
              <p>{result.tip}</p>
              <RoutineCard answers={answers} />
              <div className="action-row">
                <Link className="action" href={result.link}>
                  {result.label}
                </Link>
                <Link className="text-link" href="/shop/gezicht/serums">Alle serums</Link>
              </div>
            </div>
          )}
        </div>
        {step > 0 && (
          <div className="quiz-controls">
            <button type="button" className="text-link" onClick={() => go(step - 1)}>
              Vorige vraag
            </button>
            {result && (
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setAnswers({})
                  go(0)
                }}
              >
                Opnieuw beginnen
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
