import Image from 'next/image'
import Link from 'next/link'
import { JELLY_URL, JELLY_PRICE, JELLY_DUO, JELLY_SAVING, jellyFaq } from '@/lib/jelly'
import { InterestForm } from '@/components/jelly/Forms'
import { ShareDuo } from '@/components/jelly/Share'
import { LaunchButton } from './LaunchPanel'
import { Plus } from './icons'

type ShopProps = { sales: boolean; via: string }

export function ShopButton({ sales, via }: ShopProps) {
  return sales ? (
    <Link className="action" href={JELLY_URL + '?via=' + via + '#verkrijgbaar'}>
      Bestel het serum
    </Link>
  ) : (
    <LaunchButton source={via}>Mail me bij de lancering</LaunchButton>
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
          Waarom een jelly?
        </h2>
        <p className="lead">
          Op je vingertop houdt de druppel zijn vorm. Op je huid strijk je hem uit tot een dun laagje. Daar
          kan je eigen crème overheen.
        </p>
        <dl>
          <div>
            <dt>Hydratatie</dt>
            <dd>Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden.</dd>
          </div>
          <div>
            <dt>Textuur</dt>
            <dd>Algin en cellulosegom geven de gel zijn lichte, iets dikkere structuur.</dd>
          </div>
          <div>
            <dt>Geur</dt>
            <dd>De formule bevat parfum en patchoeli-olie.</dd>
          </div>
        </dl>
        <Link className="text-link" href="/ingredients">
          Bekijk alle ingrediënten
        </Link>
      </div>
    </section>
  )
}

export function DuoBand() {
  const href = JELLY_URL + '?set=duo&via=home-duo'
  return (
    <section className="duo-band" id="samen" data-hide-sticky aria-labelledby="duo-title">
      <figure>
        <Image
          src="/jelly/duo.webp"
          alt="Twee flacons MAUYI Jelly Serum op een glazen plank"
          fill
          sizes="(max-width: 760px) 100vw, 48vw"
        />
      </figure>
      <div>
        <p className="duo-caption">Jelly Serum &nbsp; / &nbsp; 2 × 30 ml</p>
        <h2 className="heading" id="duo-title">
          Eentje voor jou.
          <br />
          Eentje voor wie?
        </h2>
        <p className="lead">
          Deel het duo met iemand die ook graag een lichte gel gebruikt. Ieder een eigen flacon, samen één
          pakket.
        </p>
        <p className="duo-price">
          <strong>€{JELLY_DUO} samen</strong> <span>€{JELLY_DUO / 2} per flacon</span>
        </p>
        <p>€{JELLY_SAVING} minder dan twee losse flacons. Inclusief bezorging op één adres in Nederland.</p>
        <div className="action-row">
          <Link className="action" href={href}>
            Bekijk het duo
          </Link>
          <ShareDuo />
        </div>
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
        Doe de serumtest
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
    <section className="closing-offer" id="lancering" data-hide-sticky aria-labelledby="closing-title">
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
          {sales ? 'Jelly Serum' : 'Een seintje bij de lancering?'}
        </h2>
        {sales ? (
          <>
            <p className="lead">€{JELLY_PRICE} voor 30 ml, inclusief bezorging in Nederland.</p>
            <ShopButton sales via={via} />
          </>
        ) : (
          <InterestForm
            source={via}
            id={via + '-email'}
            intro="We sturen je één e-mail zodra je het Jelly Serum kunt bestellen."
          />
        )}
      </div>
    </section>
  )
}
