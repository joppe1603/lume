import { choiceQuestions } from './keuzevragen'
import { SITE_URL } from '@/lib/site-metadata'
import { bySlug, productUrl, readyChoices, type Product } from './index'
import { guidance } from './advies'
import { fullLists } from './inci'
import { buyerQuestion } from './vragen'
import info from './gebruik.json'

const original: Record<string, string[][]> = {
  'jelly-serum': [
    ['Kan ik Jelly Serum ook ’s avonds gebruiken?', 'Ja. Reinig je gezicht, verdeel een dun laagje gel en gebruik daarna je nachtcrème.'],
    ['Bevat Jelly Serum parfum?', 'Ja. Bij de productinformatie bovenaan staat de volledige ingrediëntenlijst.'],
    ['Hoeveel serum zit er in een duo of trio?', 'Elke flacon bevat 30 ml. Een duo bevat in totaal 60 ml en een trio 90 ml.'],
  ],
  reinigingsmelk: [
    ['Gebruik ik de melk voor of na een make-upremover?', 'Neem eerst je oogmake-up weg met de remover. Masseer de melk daarna over de rest van je gezicht.'],
    ['Wat gebruik ik na de reinigingsmelk?', 'Dep je gezicht droog en breng daarna een serum of je eigen crème aan.'],
    ['Bevat deze reinigingsmelk parfum?', 'Ja. Je vindt de volledige ingrediëntenlijst bij de productinformatie bovenaan.'],
  ],
  dagcreme: [
    ['Waar past zonbescherming in mijn ochtendroutine?', 'Gebruik je dagcrème eerst. Breng daarna je zonbescherming aan en bewaar foundation of concealer voor het laatst.'],
    ['Hoe breng ik make-up aan over mijn dagcrème?', 'Geef de crème even tijd om in te trekken. Begin met een dun laagje make-up en dep extra dekking alleen op de plekken waar je die wilt.'],
    ['Zit er parfum in deze dagcrème?', 'Ja. Bekijk de volledige ingrediëntenlijst bovenaan de pagina als je specifieke geurstoffen wilt controleren.'],
  ],
}

export function questions(p: Product) {
  const product = info[p.slug as keyof typeof info]
  const buyer = buyerQuestion(p.slug)
  const answers = [...product.faq, ...(original[p.slug] ?? [])]
  if (buyer) answers.unshift([buyer.question, buyer.answer])
  if (!original[p.slug]) {
    const options = readyChoices(p)
    const first = options[0]
    const sizes = Array.from(new Set(options.map(o => o.size).filter(Boolean)))
    if (first?.inside.length) {
      answers.push(['Welke producten zitten er in deze set?', options.map(o =>
        (options.length > 1 ? o.label + ' bevat ' : 'De set bevat ') +
        new Intl.ListFormat('nl').format(o.inside.map(part => part.name + (part.detail ? ' (' + part.detail + ')' : ''))) + '.'
      ).join(' ')])
    } else if (options.length > 1) {
      const labels = Array.from(new Set(options.map(o => o.label)))
      answers.push([p.section === 'Kaarsen' ? 'Welke geuren zijn er?' : 'Welke uitvoeringen kan ik vergelijken?',
        new Intl.ListFormat('nl').format(labels) + '. Kies bovenaan een uitvoering om de bijbehorende verpakking te bekijken.'])
    } else if (first?.ingredients.length) {
      answers.push(['Welke ingrediënten staan er op het etiket?', 'De formule bevat onder meer ' + new Intl.ListFormat('nl').format(first.ingredients) + (fullLists(first).length ? '. De volledige lijst staat bij de productinformatie bovenaan.' : '. Controleer voor de volledige lijst het etiket op je verpakking.')])
    } else if (sizes.length) {
      answers.push(['Wat is de inhoud per verpakking?', p.name + ' bevat ' + sizes.join(' of ') + ' per verpakking.'])
    }
    const match = first?.also.find(x => x.style === 'large' || x.style === 'mini')
    if (match) answers.push([match.style === 'mini' ? 'Is er een kleiner formaat om te proberen?' : 'Welk formaat kan ik na de mini kiezen?', match.name + ' bevat ' + match.detail + '. Je vindt dit formaat via de productkeuze bovenaan de pagina.'])
    const other = guidance(p)?.other
    if (other && answers.length < 5) answers.push(['Waarin verschilt ' + other.name + '?', other.intro])
  }
  const choice = choiceQuestions[p.slug]
  const target = choice && bySlug.get(choice[2])
  if (choice && target) answers.push([choice[0], choice[1]])
  // The text, rather than the list position, keeps links intact when questions move.
  return answers.map(([name, text]) => ({
    name, text,
    related: target && name === choice?.[0] ? { href: productUrl(target), label: target.name } : undefined,
    id: 'vraag-' + name.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  }))
}

export function productQuestions(p: Product) {
  const page = SITE_URL + productUrl(p)
  return {
    '@type': 'WebPageElement',
    '@id': page + '#productvragen',
    name: 'Veelgestelde vragen over ' + p.name,
    hasPart: questions(p).map(({ id, name, text }) => ({
      '@type': 'Question', '@id': page + '#' + id, url: page + '#' + id, name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  }
}
