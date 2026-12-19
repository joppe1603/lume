import Image from 'next/image'
import Link from 'next/link'
import { JELLY_URL, jellyFaq } from '@/lib/jelly'
import OrderButton from '@/components/jelly/OrderButton'
import { Plus } from './icons'

type ShopProps = { sales: boolean; via: string }

export function ShopButton({ sales, via }: ShopProps) {
  return (
    <Link className="action" href={JELLY_URL + '?via=' + via}>
      {sales ? 'Kies je serum' : 'Bekijk Jelly Serum'}
    </Link>
  )
}

export function Formula() {
  return (
    <section className="formula-feature" id="het-serum" aria-labelledby="formula-title">
      <div className="formula-images">
        <figure>
          <Image
            src="/jelly/druppel.webp"
            alt="Een druppel gel uit de pipet boven een vingertop"
            fill
            sizes="(max-width: 760px) 57vw, 29vw"
          />
        </figure>
        <figure>
          <Image
            src="/jelly/gel.webp"
            alt="Een dunne streek transparante gel"
            fill
            sizes="(max-width: 760px) 39vw, 19vw"
          />
        </figure>
      </div>
      <div className="formula-text" id="de-formule">
        <h2 className="heading" id="formula-title">
          Onder je crème
        </h2>
        <p className="lead">
          Verdeel na het reinigen een dun laagje serum over je gezicht. Breng daarna je crème aan.
        </p>
        <Link className="text-link" href="/ingredients">
          Bekijk de ingrediënten
        </Link>
      </div>
    </section>
  )
}

export function QuizBand() {
  return (
    <section className="skin-question">
      <h2 className="heading">Past dit serum bij je?</h2>
      <p>
        Na vier vragen zie je of de gel bij je past. Bewaar je eigen routinekaart op je telefoon, zonder je
        e-mailadres in te vullen.
      </p>
      <Link href="/serumtest?via=home-quiz" className="action action-outline">
        Kies je gezichtsserum
      </Link>
    </section>
  )
}

export function Faq({ sales, id = 'vragen' }: { sales: boolean; id?: string }) {
  const questions = jellyFaq(sales)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  return (
    <section id={id} className="shop-faq" aria-labelledby={id + '-title'}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <div>
        <h2 id={id + '-title'} className="heading">
          Veelgestelde vragen
        </h2>
        <Link className="text-link" href="/community">
          Stel ons een vraag
        </Link>
      </div>
      <div className="accordions">
        {questions.map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={20} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
        <Link href="/faq" className="text-link">
          Alle vragen en antwoorden
        </Link>
      </div>
    </section>
  )
}

export function FinalCta({ sales, via }: ShopProps) {
  return (
    <section className="closing-offer" id="jelly-bestellen" data-hide-sticky aria-labelledby="closing-title">
      <figure>
        <Image
          src="/jelly/in-de-hand.webp"
          alt="De glazen flacon van 30 ml in een hand"
          fill
          sizes="(max-width: 700px) 100vw, 46vw"
        />
      </figure>
      <div>
        <h2 id="closing-title" className="heading">
          Jelly Serum
        </h2>
        <p className="lead">30 ml · inclusief bezorging in Nederland</p>
        <OrderButton sales={sales} source={via} compact />
      </div>
    </section>
  )
}
