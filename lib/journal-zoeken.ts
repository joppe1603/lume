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
    .replace(/\bpaula s\b/g, 'paulas')
    .replace(/\bserums\b/g, 'serum')
    .replace(/\bhyaluron\s+zuur\b/g, 'hyaluronzuur')
    .replace(/\bpuisten\b/g, 'acne')
    .replace(/\b(?:gezichtsverzorgingsroutine|gezichts routine)\b/g, 'gezicht routine')
    .replace(/\bhyaluronic(?: acid)?\b|\bhyaluron(?:zuur)?(?:serum)?\b/g, 'hyaluronzuur')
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
    .replace(/\b(?:skincare|gezichtsverzorging|huidverzorgings)\b/g, 'huidverzorging')
    .replace(/\bgezichtsroutine\b/g, 'gezicht routine')
    .replace(/\bvoorjaars?\b/g, 'voorjaar')
    .replace(/\b(?:verstoord|verstoorde|kapot|kapotte)\b/g, 'beschadigd')
    .replace(/\b(?:stimulatie|stimuleert|stimuleren)\b/g, 'stimuleren')
    .replace(/\b(?:puistvlekjes|donkere vlek(?:jes?|ken)?|bruine vlek(?:jes?|ken)?)\b/g, 'pigmentvlekken')
    .replace(/\b(?:side effects|effects of|nebenwirkungen|efeitos colaterais)\b/g, 'bijwerkingen')
    .replace(/\b(?:haute? schalt sich|schilfers?|schilferen|schilferige)\b/g, 'schilferen')
    .replace(/\b(?:stap voor stap|opbouwen|bouw|bouwt)\b/g, 'opbouw')
    .replace(/\b(?:hoe laat|wanneer)\b/g, 'moment')
    .replace(/\b(?:retinol|niacinamide|vitaminec) for beginners\b/g, (t) => t.replace(' for ', ' '))
    .replace(/\b(?:starter|starting)\b/g, 'begin')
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
    .replace(/\b(?:zwanger|zwangerschap)\b/g, 'zwangerschap')
    .replace(/\bondersteunt\b/g, 'ondersteunen')
    .replace(/\b(?:porieverfijner|porien)\b/g, 'porien')
    .replace(/\b(?:combinatie|combineren)\b/g, 'combineren')
    .replace(/\b(?:collageenaanmaak|collageenproductie)\b/g, 'collageen stimuleren')
    .trim()
  return Array.from(new Set(clean.split(/\s+/).filter((t) => t.length > 1 && !noise.has(t))))
}

const extra: Record<string, string> = {
  'gel-of-serum': 'hyaluronzuur gel serum hyalurongel verschil vergelijken textuur',
  'ceramiden': 'ceramide ceramiden huidbarriere vocht vetten',
  'niacinamide-reactie': 'niacinamide bijwerkingen reactie roodheid jeuk',
  'niacinamide-pigment': 'niacinamide pigment pigmentvlekken donkere vlekjes',
  'porien-wangen': 'wang grove wijde grote',
  'parfumvrij-geurloos': 'parfumvrij parfumvrije geur parfum geurloos fragrance free unscented ruikt',
  'creme-zonder-parfum': 'parfumvrij parfumvrije make up foundation dagcreme',
  'parfumvrije-nachtcreme': 'nachtcreme rijke textuur parfumvrij verschil',
  'leave-in': 'leave in leavein conditioner mist na shampoo droog haar',
  'conditioner-uitspoelen': 'conditioner uitspoelen verdunnen laten zitten',
  'krullen-masker': 'masker haarmasker krullen krullenmasker inwerken intrekken',
  'serum-rolletjes': 'pilling rollen rolletjes rullen rult vlokjes make up foundation zonnebrand spf huid serum',
  'retinol-avond': 'ingekapseld elke dag dagelijks schema introduceren veilig opbouw gebruik vaak moment',
  'retinol-werking': 'veilig werkt echt effect',
  'retinol-hyaluronzuur': 'verschil',
  'barriere-herstel': 'droog gevoelig huidverzorging herstellen ondersteuning',
  'volgorde-basis': 'skincare',
  'serum-kiezen': 'nodig kiezen',
  'vitamine-c-werking': 'effect doel huid',
  'geur-ochtend': 'parfum beperkt verdraagt',
  'bodylotion': 'body lotion',
  'retinol-creme': 'volgorde irritatie',
  'retinol-reactie': 'slechter erger retinol worse after skin ruined prikken',
  'retinol-concentratie': 'percentage sterkte',
  'littekens-verdwijnen': 'weg verwijderen verdwijnen af',
  'routine-droog': 'huidverzorging gezicht geschikt producten',
  'body-droog': 'lichaam natuurlijk natuurlijke hydrateren',
  'ochtend-hydratatie': 'hydratatie hydrateren huidverzorging',
  'korte-routine': 'weinig minimaal eenvoudige huidverzorging producten',
  'creme-ochtend-avond': 'huidverzorging producten',
  'volgorde-hydratatie': 'huidverzorging skincare',
  'barriere-douche': 'trekt trekkerig wassen',
  'vochtverlies': 'huidbarriere vocht verliest',
  'collageen-aanmaak': 'aanmaken productie collageenproductie collageenaanmaak stimuleren huidverzorging ondersteunen',
  'zon-routine': 'huidverzorging routine zonbescherming spf beschermt beschermen',
  'zwangerschap-gevoelig': 'veilig veiligste alternatieven',
  'bakuchiol-rimpels': 'werking effectief',
  'alternatief': 'plantaardig natuurlijk',
  'barriere-versterken': 'versterken beschermen producten',
  'hyaluronic-acid': 'werking betekenis',
  'hyaluron-kiezen': 'routine huidverzorging',
  'serum-makeup': 'makeup foundation opmaken',
  'retinol-hyaluron-volgorde': 'volgorde combineren samen',
  'hyaluron-niacinamide': 'volgorde combineren samen',
  'vitamine-c-hyaluron': 'volgorde combineren samen',
  'retinol-jeuk': 'bijwerkingen side effects roodheid red face schilferen',
  'retinol-acne': 'helpt',
  'serum-betekenis': 'gezicht',
  'serum-moment': 'moment gebruik tijdstip',
  'serum-gebruik': 'aanbrengen volgorde',
  'vochtarme-huid': 'gezicht herkennen',
  'vochtarme-creme': 'vochtarme huid herstellen',
  'routine-opbouw': 'huidverzorging routine naturel natuurlijke',
  'routine-voorjaar': 'huidverzorging',
  'niacinamide-moment': 'combineren samen with',
  'vitamine-c-moment': 'moment',
  'vitamine-c-hoe-vaak': 'moment aanbrengen',
  'zwangerschap-retinol': 'vermijden',
  'barriere-serum': 'huidbarriere combineren lijntjes',
  'restacne': 'bruine rode vlekjes puistjes littekens weghalen verwijderen',
  'littekens-puistjes': 'helpt doen natuurlijk behandelen',
  'niacinamide-porien': 'zichtbaar maken minder verfijnen verkleinen serum',
  'niacinamide-werking': 'werking',
  'niacinamide-combineren': 'andere producten gebruiken samen combineren',
  'verstopte-porien': 'porie verstopt mee-eters',
  'vitamine-c-volgorde': 'moment volgorde routine',
  'verzorging-evalueren': 'werkt werking',
  'ordinary-b5': 'alternatieve alternatives',
  'bakuchiol-werking': 'effect werkt geschikt',
}
const ordinary = new Set(['gebruik', 'huid', 'huidverzorging', 'gezicht', 'serum', 'routine', 'producten'])
const weight = (word: string) => ordinary.has(word) ? 0.4 : 1
export const jumpTo = (slug: string, { q, id }: JournalQuestion, path = '/journal/' + slug): Jump =>
  ({ slug, q, id, path: path + '#' + id })

const active = new Set(['vitaminec', 'niacinamide', 'bakuchiol', 'acne', 'litteken', 'retinol', 'hyaluronzuur', 'huidbarriere', 'collageen', 'geur', 'zon', 'zwangerschap', 'panthenol', 'salicylzuur'])
function answerIntent(value: string, terms: string[]) {
  const has = (term: string) => terms.includes(term)
  if (has('vitaminec') && has('ochtend') && has('avond') && !has('hyaluronzuur') && !has('retinol') && !has('niacinamide')) return 'vitamine-c-ochtend-avond'
  if (has('huidbarriere') && terms.every(t => t === 'huidbarriere' || t === 'gezicht')) return 'barriere-herstel'
  if (has('gezicht') && has('routine') && terms.length === 2) return 'volgorde-basis'
  if (has('niacinamide') && has('pigmentvlekken') && !has('retinol')) return 'niacinamide-pigment'
  if (has('niacinamide') && !has('retinol') && (has('bijwerkingen') || has('reactie') || has('jeuk'))) return 'niacinamide-reactie'
  if ((has('gel') && (has('serum') || has('hyaluronzuur'))) || has('hyalurongel')) return 'gel-of-serum'
  if (has('porien') && (has('wangen') || has('wang'))) return 'porien-wangen'
  if (/\b(pilling|rult|rullen|rolletjes|vlokjes|rollen)\b/i.test(value)) return 'serum-rolletjes'
  if (has('conditioner') && (has('verdunnen') || (has('uitspoelen') && !has('leave')) || has('zitten'))) return 'conditioner-uitspoelen'
  if ((has('leave') || has('leavein')) && !has('masker')) return 'leave-in'
  if (has('krullenmasker') || (has('krullen') && (has('haarmasker') || has('masker')))) return 'krullen-masker'
  if (/\bnachtcr[eè]me\b/i.test(value) && /\b(?:zonder parfum|parfumvrij|parfumvrije)\b/i.test(value)) return 'parfumvrije-nachtcreme'
  if (has('geurloos') || has('unscented') || has('fragrance') || (has('ruikt') && (has('parfumvrij') || has('parfumvrije')))) return 'parfumvrij-geurloos'
  const sequence = /\b(?:eerst|volgorde|combineren|samen|voor of na)\b/i.test(value)
  if (has('paulas') && has('choice') && (has('retinol') || /\b1\s*%/.test(value))) return 'paulas-retinol'
  if (has('retinol') && has('hyaluronzuur')) return sequence ? 'retinol-hyaluron-volgorde' : 'retinol-hyaluronzuur'
  if (has('vitaminec') && has('niacinamide')) return 'vitamine-c-niacinamide'
  if (has('vitaminec') && has('combineren') && has('niet')) return 'vitamine-c-combineren'
  if (has('niacinamide') && has('hyaluronzuur')) return 'hyaluron-niacinamide'
  if (has('niacinamide') && has('combineren') && terms.filter(t => active.has(t)).length === 1) return 'niacinamide-combineren'
  if (has('vitaminec') && has('moment') && !has('vaak') && !has('avond') && !has('ochtend')) return 'vitamine-c-volgorde'
  if (has('vitaminec') && has('hyaluronzuur') && sequence) return 'vitamine-c-hyaluron'
  if (has('retinol') && has('acne') && !has('pigmentvlekken')) return 'retinol-acne'
  if (has('retinol') && has('pigmentvlekken')) return 'retinol-pigment'
  if (has('retinol') && has('zwangerschap')) return 'zwangerschap-retinol'
  if ((has('rode') || has('bruine')) && has('acne')) return 'restacne'
  if (has('huidbarriere') && has('lijntjes')) return 'barriere-serum'
  if (has('retinol') && has('bijwerkingen')) return 'retinol-jeuk'
  if (has('retinol') && has('niacinamide')) {
    const compare = /\b(?:of|or|vs|kiezen|kies|verschil|huidtint|compare|versus)\b/i.test(value)
    return sequence || !compare ? 'niacinamide-moment' : 'niacinamide-of-retinol'
  }
  if (has('hyaluronzuur')) {
    if (has('puur') || has('zuiver')) return 'hyaluron-puur'
    if (has('vette') || has('vet')) return 'hyaluron-vette-huid'
    if (has('concentratie') || has('complex')) return 'hyaluron-concentratie'
  }
  if (has('huidbarriere') && has('versterken')) return 'barriere-versterken'
  if (has('huid') && has('herstellen') && !has('litteken')) return 'barriere-herstel'
  if (has('retinol') && terms.length === 1) return 'retinol-werking'
  if (has('niacinamide') && (has('moment') || has('ochtend') || has('avond')) && !has('retinol')) return 'niacinamide-frequentie'
  if (has('niacinamide') && terms.every(t => ['niacinamide','gezicht','serum','huid'].includes(t))) return 'niacinamide-werking'
  if (has('retinol') && terms.length <= 4 && terms.every(t => ['retinol','begin','serum','gebruik','vaak','opbouw','moment','avond','ochtend'].includes(t))) return 'retinol-avond'
  if (terms.some(t => active.has(t))) return
  if (has('serum') && has('make') && has('up')) return 'serum-makeup'
  if (has('toner') && has('serum')) return 'toner-volgorde'
  if (has('routine') && has('voorjaar')) return 'routine-voorjaar'
  if (has('serum') && (has('dagcreme') || has('creme')) && sequence) return 'serum-eerst'
  if (has('serum') && terms.every(t => ['serum','huid','gezicht','gebruik','moment','avond','ochtend'].includes(t))) {
    if (has('moment') || has('ochtend') || has('avond')) return 'serum-moment'
    return has('gebruik') ? 'serum-gebruik' : 'serum-betekenis'
  }
}

export function findAnswers(posts: SearchArticle[], query: string, limit = 4) {
  const terms = topicTerms(query)
  if (!terms.length || /\b(?:bloed\w*|botox|vitamine a tekort)\b/i.test(query)) return []
  const total = terms.reduce((n, t) => n + weight(t), 0)
  const result: (Jump & { score: number })[] = []
  const focus = terms.filter((t) => active.has(t))
  const intent = answerIntent(query, terms)
  const phrase = query.trim().toLocaleLowerCase('nl-NL').replace(/[?!.]+$/, '')
  for (const post of posts) {
    const title = topicTerms(post.title)
    for (const item of post.questions) {
      if (item.q.toLocaleLowerCase('nl-NL').replace(/[?!.]+$/, '') === phrase) {
        result.push({ ...jumpTo(post.slug, item, post.path), score: total + 4 })
        continue
      }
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
      const relevant = intent === item.id.slice(6)
      const offTopic = topics.some((t) => active.has(t) && !focus.includes(t))
      if (!relevant && (!direct || (score / total < .56 && direct < 2.8))) continue
      const exact = terms.join(' ') === topics.join(' ')
      const surplus = topics.filter((t) => !terms.includes(t)).length
      result.push({
        ...jumpTo(post.slug, item, post.path),
        score: score + (relevant ? 2 : 0) - (offTopic ? .46 : 0) + direct / (topics.length + 1) * .2 + (exact ? .7 : 0) - surplus * .025,
      })
    }
  }
  return result.sort((a, b) => b.score - a.score).slice(0, limit)
}

export function wantsAnswer(query: string) {
  return /\b(hoe|wat|waar|waarom|welk|welke|moet|kan|kunnen|wanneer|mag|volgorde|eerst|combineren|verschil|herstellen|ondersteunen|pilling|rult|rolletjes|vlokjes|geurloos|which|does)\b|\?/i.test(query)
}
