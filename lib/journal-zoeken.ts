export type JournalQuestion = { id: string; q: string }
export type SearchArticle = { slug: string; path?: string; title: string; questions: JournalQuestion[] }
export type Jump = { q: string; id: string; slug: string; path: string }

const noise = new Set((
  'a aan als ben bij dan dat de deze dit die do doet een en er ga geef goed goede graag heb het hoe ik in is ' +
  'je jij jouw kan kies kiezen komt koop kopen kun maar me met mijn moet na of om op pas passen past te ' +
  'aanbevelingen aantal aanhouden beste dagelijkse does eerst gekocht gericht juiste kom last look maximale mee my net nieuwe oplossingen tijdens using vinden volledig worden your zowel zoek zeer ' +
  'tegen the to uit van vanaf vind voor wat welke welk when waar why wil word zijn zit zo zou'
).split(' '))

// Keep actual questions local to the visitor. Collapse common Dutch compounds and product spellings.
export function topicTerms(value: string) {
  const clean = value.toLocaleLowerCase('nl').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bvit(?:amine|amin)?\s*c\b/g, 'vitaminec')
    .replace(/\bhyaluronic acid\b|\bhyaluron(?:zuur)?(?:serum)?\b/g, 'hyaluronzuur')
    .replace(/\bmoisturi[sz]er\b|\b(?:dag|nacht|gezichts|gezichtsdag)creme\b/g, 'creme')
    .replace(/\b(retinol|niacinamide|bakuchiol|vitaminec|hyaluronzuur)serum\b/g, '$1 serum')
    .replace(/\b(acne)littekens?\b/g, '$1 litteken')
    .replace(/\b(puist(?:je)?s?|pukkels?)\b/g, 'acne')
    .replace(/\blittekens\b/g, 'litteken')
    .replace(/\b(?:skincareroutine|huidverzorgingsroutine)\b/g, 'huidverzorging routine')
    .replace(/\bhuidverzorgingsproducten\b/g, 'huidverzorging producten')
    .replace(/\bhuidverzorgingsmerk\b/g, 'merk')
    .replace(/\bstimuleer\b/g, 'stimuleren')
    .replace(/\bhydrateert\b/g, 'hydrateren')
    .replace(/\b(?:avond|ochtend)schema\b/g, (t) => t.slice(0, -6) + ' schema')
    .replace(/\bskincare\b/g, 'huidverzorging')
    .replace(/\banti aging\b|\brimpels?\b/g, 'lijntjes')
    .replace(/\bskin\b/g, 'huid')
    .replace(/\bitch(?:y|ing)?\b/g, 'jeuk')
    .replace(/\b(?:beginnen|beginners?|starten)\b/g, 'begin')
    .replace(/\bbeschadigde?\b|\bverzwakte?\b|\baangetast\b/g, 'beschadigd')
    .replace(/\bdroge\b/g, 'droog')
    .replace(/\bgevoelige\b/g, 'gevoelig')
    .replace(/\bbarriere\b/g, 'huidbarriere')
    .replace(/\b(?:stappenplan|stappen)\b/g, 'volgorde')
    .replace(/\b(?:ochtend|avond)routine\b/g, (term) => term.slice(0, -7) + ' routine')
    .replace(/\b(?:smeren|gebruiken|aanbrengen|gebruik)\b/g, 'gebruik')
    .trim()
  return Array.from(new Set(clean.split(/\s+/).filter((t) => t.length > 1 && !noise.has(t))))
}

const extra: Record<string, string> = {
  'retinol-avond': 'ingekapseld elke dag dagelijks schema introduceren veilig',
  'retinol-werking': 'veilig',
  'retinol-hyaluronzuur': 'verschil',
  'bakuchiol-werking': 'effect werkt',
  'barriere-herstel': 'droog gevoelig huidverzorging',
  'volgorde-basis': 'skincare',
  'serum-kiezen': 'nodig kiezen',
  'vitamine-c-werking': 'effect doel huid',
  'geur-ochtend': 'parfum beperkt verdraagt',
  'bodylotion': 'body lotion',
  'retinol-creme': 'volgorde irritatie',
  'retinol-reactie': 'slechter erger retinol worse after skin',
  'retinol-concentratie': 'percentage opbouwen sterkte',
  'littekens-verdwijnen': 'weg verwijderen verdwijnen af',
  'littekens-puistjes': 'helpt doen',
  'routine-droog': 'huidverzorging gezicht geschikt producten',
  'body-droog': 'lichaam natuurlijk natuurlijke hydrateren',
  'ochtend-hydratatie': 'hydratatie hydrateren huidverzorging',
  'korte-routine': 'weinig minimaal eenvoudige huidverzorging producten',
  'creme-ochtend-avond': 'huidverzorging producten',
  'volgorde-hydratatie': 'huidverzorging skincare',
  'barriere-douche': 'huidbarriere producten ingredienten',
  'vochtverlies': 'huidbarriere vocht verliest',
  'collageen-aanmaak': 'collageenproductie stimuleren',
  'zon-routine': 'huidverzorging routine zonbescherming spf beschermt beschermen',
  'zwangerschap-gevoelig': 'veilig veiligste alternatieven',
  'bakuchiol-rimpels': 'werking effectief',
  'alternatief': 'plantaardig natuurlijk',
}
const ordinary = new Set(['gebruik', 'huid', 'huidverzorging', 'gezicht', 'serum', 'routine', 'producten'])
const weight = (word: string) => ordinary.has(word) ? 0.4 : 1
export const jumpTo = (slug: string, { q, id }: JournalQuestion, path = '/journal/' + slug): Jump =>
  ({ slug, q, id, path: path + '#' + id })

export function findAnswers(posts: SearchArticle[], query: string, limit = 4) {
  const terms = topicTerms(query)
  if (!terms.length) return []
  const total = terms.reduce((n, t) => n + weight(t), 0)
  const result: (Jump & { score: number })[] = []
  const focus = terms.filter((t) => ['vitaminec', 'niacinamide', 'bakuchiol', 'acne', 'litteken', 'retinol', 'hyaluronzuur', 'huidbarriere', 'collageen', 'geur', 'zon', 'zwangerschap'].includes(t))
  for (const post of posts) {
    const title = topicTerms(post.title)
    for (const item of post.questions) {
      const topics = topicTerms(item.q)
      const aliases = topicTerms(extra[item.id.slice(6)] || '')
      if (focus.some((term) => !topics.includes(term) && !aliases.includes(term) && !title.includes(term))) continue
      let score = 0
      let direct = 0
      for (const term of terms) {
        const hit = topics.includes(term) ? 1 : aliases.includes(term) ? .94 :
          term.length >= 4 && topics.some((t) => t.startsWith(term)) ? .82 : 0
        if (hit) direct += weight(term)
        score += (hit || (title.includes(term) ? .3 : 0)) * weight(term)
      }
      if (!direct || (score / total < .56 && direct < 2.8)) continue
      const exact = terms.join(' ') === topics.join(' ')
      const surplus = topics.filter((t) => !terms.includes(t)).length
      result.push({
        ...jumpTo(post.slug, item, post.path),
        score: score + direct / (topics.length + 1) * .2 + (exact ? .7 : 0) - surplus * .025,
      })
    }
  }
  return result.sort((a, b) => b.score - a.score).slice(0, limit)
}

export function wantsAnswer(query: string) {
  return /\b(hoe|wat|waar|waarom|welk|welke|moet|kan|wanneer|mag|volgorde|which|does)\b|\?/i.test(query)
}
