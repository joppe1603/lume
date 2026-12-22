import Link from 'next/link'
import VraagAnker from '@/components/VraagAnker'
import { questions, productQuestions } from '@/lib/collectie/productvragen'
import { bySlug, isInstalled, guideUrl, primaryGuide, productUrl, readyChoices, type Product } from '@/lib/collectie'
import { furtherReading } from '@/lib/collectie/verder-lezen'
import info from '@/lib/collectie/gebruik.json'
import { PackShot } from './Pack'
import css from './ProductDetails.module.css'

export function ProductFaq({ slug, back = 'product-heading' }: { slug: string; back?: string }) {
  const p = bySlug.get(slug)
  if (!p) return null
  const reading = furtherReading(slug)
  return <section className={css.faq} id="productvragen" aria-labelledby="vragen-titel">
    <VraagAnker article={slug} />
    {isInstalled(p) && (
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...productQuestions(p) }).replace(/</g, '\\u003c'),
      }} />
    )}
    <div>
      <span className={css.label}>{p.name}</span>
      <h2 id="vragen-titel">Veelgestelde vragen</h2>
      <a href={'#' + back}>Terug naar het product</a>
    </div>
    <div className={css.answers}>
      {questions(p).map(({ id, name, text, related }) => <details key={id} id={id}>
        <summary>{name}</summary>
        <p>{text}{related && <Link className={css.choice} prefetch={false} href={related.href}>Bekijk {related.label}</Link>}</p>
      </details>)}
      {reading && <Link className={css.large} prefetch={false} href={reading[0]}>{reading[1]}</Link>}
    </div>
  </section>
}

export function ProductMethod({ item }: {item: Product}) {
  const data = info[item.slug as keyof typeof info]
  const guide = primaryGuide(item)
  const choices = readyChoices(item)
  const set = !data.steps.length
  const heading = item.slug === 'geurkaars-sojawas' ? 'Kies je geur' : item.guide === 'tint-kiezen' ? 'Vind je tint' : 'Zo gebruik je het'
  return <section className={css.method} id="gebruik" aria-labelledby="gebruik-titel">
    <div className={css.head}>
      <h2 id="gebruik-titel">{set ? 'In de set' : heading}</h2>
      {guide && <Link prefetch={false} href={guideUrl(guide)}>{guide.cta}</Link>}
    </div>
    {set ? choices.map(choice => <div key={choice.id}>
      {choices.length > 1 && <h3>{choice.label}</h3>}
      <div className={css.contents}>
        {choice.inside.map(part => {
          const product = bySlug.get(part.href.split('/')[2].split(/[?#]/)[0])
          return <Link key={part.href} href={part.href} prefetch={false}>
            <PackShot photo={part.photo} />
            <span><strong>{part.name}</strong><small>{part.detail}</small>
            {product && <span>{product.intro.match(/^.*?[.!?](?= |$)/)?.[0] ?? product.intro}</span>}</span>
          </Link>
        })}
      </div>
    </div>) : <ol className={css.steps}>
      {data.steps.map((text, i) => <li key={i}><span aria-hidden="true">0{i+1}</span><p>{text}</p></li>)}
    </ol>}
    {item.larger && bySlug.get(item.larger) && <Link className={css.large} href={productUrl(bySlug.get(item.larger)!)}>Bekijk het normale formaat · {bySlug.get(item.larger)!.options[0].size}</Link>}
  </section>
}
