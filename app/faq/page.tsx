import Link from 'next/link'
import { Frame } from '@/components/jelly/Frame'
import { Plus } from '@/components/mauyi/icons'
import { jellySalesOpen } from '@/lib/jelly-service'
import { merchant } from '@/lib/merchant'
import { pageMetadata } from '@/lib/site-metadata'
import { helpTopics } from './vragen'
import './vragen.css'

export const metadata = pageMetadata(
  '/faq',
  'Veelgestelde vragen over producten, bestellen en retour',
  'Hulp bij je productkeuze en vragen over bewaren, bestellen, bezorging of retourneren. Bekijk de antwoorden of neem contact op met MAUYI.',
  '/collectie/sfeer.webp',
)

export default async function FAQPage() {
  const open = await jellySalesOpen()
  const topics = helpTopics(open)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: topics.flatMap((topic) =>
      topic.questions.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    ),
  }

  return (
    <Frame>
      <main className="ma-help">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
        <header className="ma-help-intro">
          <h1>Veelgestelde vragen</h1>
          <a className="text-link" href="#contact">
            Stel je vraag
          </a>
        </header>
        <div className="ma-help-content">
          <nav aria-label="Kies een onderwerp">
            {topics.map(({ id, nav }) => (
              <a key={id} href={'#' + id}>
                {nav}
              </a>
            ))}
          </nav>
          <div className="ma-help-topics">
            {topics.map(({ id, title, questions }, index) => (
              <section key={id} id={id} aria-labelledby={id + '-titel'}>
                <h2 id={id + '-titel'}>{title}</h2>
                {questions.map(({ q, a, href, label }, i) => (
                  <details key={q} open={i === 0 && (index === 0 || (!open && id === 'bestellen'))}>
                    <summary>
                      {q}
                      <Plus size={19} />
                    </summary>
                    <div className="ma-help-answer">
                      <p>{a}</p>
                      <Link href={href} className="text-link" prefetch={false}>
                        {label}
                      </Link>
                    </div>
                  </details>
                ))}
              </section>
            ))}
          </div>
        </div>
        <section id="contact" className="ma-help-contact" aria-labelledby="contact-titel">
          <div>
            <h2 id="contact-titel">Staat je vraag er niet bij?</h2>
            <p>Gaat het over een bestelling? Stuur je bestelnummer mee.</p>
          </div>
          <div>
            <a className="action" href={'mailto:' + merchant.contact}>
              Mail {merchant.contact}
            </a>
            <Link className="text-link" href="/community#verkoper">
              Andere contactmogelijkheden
            </Link>
          </div>
        </section>
      </main>
    </Frame>
  )
}
