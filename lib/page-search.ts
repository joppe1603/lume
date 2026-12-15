import { JELLY_URL } from './jelly'

type Page = { path: string; label: string }

const topics: Record<string, string> = {
  [JELLY_URL]:
    'mauyi gezichtsserum kopen bestellen prijs 52 euro kosten beschikbaarheid voorraad verkrijgbaar lancering mail wachtlijst verpakking flacon etiket pipet doosje inhoud',
  [JELLY_URL + '?set=duo']:
    'duo samen pakket cadeau kado cadeaugeven delen 2 flacons voordeel bundel set prijs 94 euro 47',
  [JELLY_URL + '?set=trio']:
    'trio delen voordeliger voordeel 3 drie flacons samen pakket prijs per stuk 132 44',
  [JELLY_URL + '?extra=both']:
    'routine set bundel alles reiniger melk reinigingsmelk jelly serum dagcreme 110 cadeau',
  '/products/reinigingsmelk':
    'reinigings melk cleanser cleansing milk gezichtsreiniger gezicht make up reinigen verwijderen ingredienten pompflacon 26',
  '/products/dagcreme':
    'gezichtscreme dag creme day cream hyaluronzuur bisabolol moisturizer normale droge huid pompflacon 36',
  '/routine': 'aanbrengen volgorde gebruik gebruiken ochtend avond gezicht reinigen creme onder spf',
  '/ingredients':
    'ingredienten inci parfum geur geurstoffen patchoeli alcohol glycerine sodium pca samenstelling allergenen',
  '/science': 'dikte textuur gel jelly viscositeit',
  '/serumtest': 'huidtest advies huidtype keuzehulp quiz testen vragen routinekaart bewaren downloaden',
  '/hyaluronzuur-serum': 'hyaluronzuur vergelijken prijs per ml parfumvrij tabel merken goedkoper kosten',
  '/retourbeleid':
    'retourneren terugsturen annuleren terugbetaling garantie levertijd levering bezorgen bezorging bezorgkosten verzendkosten pakket nederland',
  '/faq':
    'vragen bestelling betalen betaling aanbetaling termijn termijnen achteraf levering verzenden levertijd',
  '/community': 'klantenservice e-mail mail hulp vraag klacht contact opnemen',
  '/waarom-mauyi': 'over ons merk herkomst letland productie producent',
  '/privacy': 'cookies gegevens voorkeuren afmelden',
}

function normalize(value: string) {
  return value
    .toLocaleLowerCase('nl')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function searchTerms(value: string) {
  const clean = normalize(value)
  return clean ? clean.split(' ') : []
}

export function matchesPage(page: Page, terms: string[], group = '') {
  if (!terms.length) return true
  const text = normalize([page.label, page.path, topics[page.path], group].join(' '))
  return terms.every((term) => text.includes(term))
}
