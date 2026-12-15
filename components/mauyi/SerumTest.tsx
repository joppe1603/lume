'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'
import { Check } from './icons'
import { LaunchButton } from './LaunchPanel'
import RoutineCard from './RoutineCard'
import { countStep } from '@/lib/jelly-flow'
import './quiz.css'

const questions = [
  {
    id: 'feel',
    title: 'Hoe voelt je huid aan het einde van de dag?',
    image: '/jelly/aanbrengen.webp',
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
    image: '/jelly/druppel.webp',
    choices: [
      ['ok', 'Ja, of het maakt me niet uit'],
      ['avoid', 'Ik gebruik graag parfumvrije producten'],
      ['sensitive', 'Mijn huid reageert soms op geurstoffen'],
    ],
  },
  {
    id: 'now',
    title: 'Wat gebruik je op dit moment?',
    image: '/jelly/ritueel.webp',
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
    image: '/jelly/gel.webp',
    choices: [
      ['light', 'Een lichte gel onder mijn crème'],
      ['rich', 'Een volle, romige crème'],
      ['any', 'Ik sta open voor allebei'],
    ],
  },
]

type Answers = Record<string, string>

function advice({ feel, scent, now, texture }: Answers) {
  const hint =
    now === 'actives'
      ? 'Gebruik je retinol of vitamine C? Houd de aanwijzingen op dat product aan en probeer de gel eerst op een ander moment van de dag.'
      : now === 'serum'
        ? 'Gebruik de gel op de plek van je huidige serum. Twee hydraterende serums over elkaar zijn meestal overbodig.'
        : now === 'basic'
          ? 'Begin met een gezichtscrème die je graag gebruikt. Als je vervolgens een extra laagje wilt, kan het serum daaronder.'
          : 'Verdeel een dun laagje na je reiniger en breng daarna je eigen crème aan.'

  if (scent !== 'ok')
    return {
      title: 'Kijk eerst naar parfumvrije opties',
      intro:
        'Het Jelly Serum bevat parfum en patchoeli-olie. Daarmee valt het buiten je voorkeur. In onze vergelijking zie je welke merken een parfumvrije optie hebben.',
      tip:
        texture === 'rich'
          ? 'Kijk ook bij de parfumvrije crèmes als je een volle textuur wilt.'
          : 'Controleer bij een gel of serum het etiket op Parfum of Fragrance. Verschillende versies van een product kunnen anders zijn samengesteld.',
      fits: false,
      link: '/hyaluronzuur-serum#vergelijken',
      label: 'Vergelijk de ingrediënten',
    }
  if (texture === 'rich')
    return {
      title: 'Begin met een volle crème',
      intro:
        'Je houdt van een romige textuur. Jelly Serum is een lichte gel. Wil je één verzorgende laag na het reinigen, dan sluit een crème beter aan.',
      tip: 'Kies een crème die je graag gebruikt. Je kunt later altijd nog een dun serum toevoegen vóór je crème.',
      fits: false,
      link: '/hyaluronzuur-serum/serum-of-creme',
      label: 'Wat is het verschil?',
    }
  if (feel === 'fine' && now === 'serum')
    return {
      title: 'Je huidige serum bevalt je al',
      intro:
        'Je huid voelt prettig aan met de producten die je gebruikt. Je hebt weinig reden om een tweede serum toe te voegen.',
      tip: 'Wil je alleen van textuur wisselen? Vergelijk je eigen serum met de gel en kijk of je het fijn vindt om parfum in je verzorging te hebben.',
      fits: false,
      link: '/alternatives',
      label: 'Vergelijk je serum',
    }
  const intros: Record<string, string> = {
    oily: 'Je zoekt een lichte laag die je dun kunt verdelen. De gel past daarbij. Hij is bedoeld voor hydratatie en geeft geen matterend effect.',
    mixed:
      'Probeer de gel eerst op je wangen. Voor je voorhoofd en neus kun je minder gebruiken of die plekken overslaan.',
    tight:
      'Je huid voelt aan het eind van de dag trekkerig. Glycerine, Sodium PCA en hyaluronzuur helpen vocht vast te houden. Je kunt je eigen crème over de gel aanbrengen.',
    fine: 'Je huidige routine voelt prettig. Als je een lichte laag wilt toevoegen, kun je Jelly Serum vóór je crème gebruiken.',
  }
  return {
    title: 'Een lichte gel past bij je',
    intro: intros[feel],
    tip: hint,
    fits: true,
    link: JELLY_URL + '?via=serumtest',
    label: 'Bekijk het Jelly Serum',
  }
}

export default function SerumTest({ sales }: { sales: boolean }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const focusNext = useRef(false)
  const question = questions[step]
  const result = !question ? advice(answers) : null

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
    <section className="quiz" aria-label="Serumtest">
      <figure>
        <Image
          key={step}
          src={question?.image || (result?.fits ? '/jelly/in-de-hand.webp' : '/jelly/gel.webp')}
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 45vw"
          priority={step === 0}
        />
      </figure>
      <div className="quiz-panel">
        <div className="quiz-count">
          <span>Serumtest</span>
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
              {result.fits && (
                <p className="quiz-offer">
                  Jelly Serum &nbsp; / &nbsp; €{JELLY_PRICE} voor 30 ml{' '}
                  <span>Inclusief bezorging in Nederland</span>
                </p>
              )}
              <div className="action-row">
                <Link className="action" href={result.link}>
                  {result.label}
                </Link>
                {result.fits &&
                  (sales ? (
                    <Link className="text-link" href={result.link + '#verkrijgbaar'}>
                      Kies je betaling
                    </Link>
                  ) : (
                    <LaunchButton source="serumtest" className="text-link">
                      Geef me een seintje
                    </LaunchButton>
                  ))}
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
