export type Preferences = Record<string, string>

// These preferences stay in memory in the browser. The printable card uses the same advice.
export function serumChoice({ scent, texture, now, feel }: Preferences) {
  const avoid = scent !== 'ok'
  const rich = texture === 'rich'
  const basic = now === 'basic'
  const keep = now === 'serum' && feel === 'fine'
  const light = texture === 'light' || (texture === 'any' && (feel === 'oily' || feel === 'mixed'))
  const inspect = scent === 'sensitive'
  const cream = avoid ? (rich ? 'Rijke crème zonder parfum' : 'Crème zonder parfum') : rich ? 'Volle crème' : 'Gezichtscrème'
  const useSerum = !avoid && !rich && !basic && !keep
  const serum = useSerum ? (light ? 'Dun laagje gel' : 'Vloeibaar serum') : (keep && !avoid && !rich ? 'Eigen serum' : '')
  const morning = ['Mild reinigen', serum, cream, 'Zonbescherming'].filter(Boolean)
  const evening = ['Make-up en SPF verwijderen', 'Gezicht reinigen', now === 'actives' ? 'Volg je eigen productetiket' : '', cream].filter(Boolean)
  const routine = { morning, evening }
  if (avoid) return {
    ...routine,
    title: inspect ? 'Begin bij het etiket' : 'Een basis zonder parfum',
    intro: inspect
      ? 'Je geeft aan dat je soms op geurstoffen reageert. Controleer de hele lijst op je eigen verpakking. Een parfumvrije formule zegt niets over hoe je huid op andere stoffen reageert.'
      : 'Je wilt verzorging zonder toegevoegd parfum. Begin bij je crème. Een extra serum is geen vereiste.',
    tip: rich ? 'Vergelijk een rijke crème zonder parfum met een lichtere dagcrème. Kies de textuur die je graag gebruikt.'
      : 'Zoek op het etiket naar Parfum en Fragrance. Controleer ook de afzonderlijk vermelde geurstoffen.',
    link: inspect ? '/ingredients#etiketcheck' : rich ? '/products/rijke-creme-zonder-parfum' : '/products/gezichtscreme-zonder-parfum',
    label: inspect ? 'Check je etiket' : rich ? 'Bekijk de rijke crème' : 'Bekijk de parfumvrije dagcrème',
    image: '/editorial-ingredienten.jpg',
  }
  if (keep && !rich) return {
    ...routine,
    title: 'Je huidige serum bevalt',
    intro: 'Je gebruikt al een hydraterend serum en je huid voelt comfortabel. Houd die stap aan. Een tweede flesje met dezelfde functie kun je overslaan.',
    tip: 'Wil je iets veranderen? Test één verandering per keer, bijvoorbeeld een andere textuur onder je crème.',
    link: '/routine/serum-of-olie',
    label: 'Vergelijk serum en olie',
    image: '/editorial-skin.jpg',
  }
  if (rich || basic) return {
    ...routine,
    title: rich ? 'Eén romige laag' : 'Eerst een fijne basis',
    intro: rich ? 'Je kiest graag voor een volle textuur. Kijk eerst of een crème na het reinigen genoeg is voor je.'
      : 'Begin met een reiniger en een crème die je graag gebruikt. Wil je later een waterig serum proberen? Dat komt tussen die twee stappen.',
    tip: feel === 'mixed' ? 'Verdeel wat meer crème over je wangen dan over je voorhoofd en neus.' : 'Gebruik overdag ook zonbescherming. Kijk op het etiket welke volgorde voor je producten geldt.',
    link: rich ? '/shop/gezicht/gezichtscremes#vergelijken' : '/routine/ochtend',
    label: rich ? 'Vergelijk crèmes' : 'Bekijk de ochtendroutine',
    image: '/editorial-skin.jpg',
  }
  return {
    ...routine,
    title: light ? 'Een dunne gel' : 'Een vloeibaar serum',
    intro: light ? 'Probeer een dun laagje Hyalurongel onder je crème. De gel bevat ook aloë vera en witte thee.'
      : 'Het Hydraterend serum met betaïne en een vorm van hyaluronzuur verdeel je onder je crème. Kies het als je liever een vloeibare textuur hebt.',
    tip: now === 'actives' ? 'Gebruik je retinol of vitamine C? Volg het etiket. Probeer een nieuw product eerst op een ander moment.'
      : now === 'serum' ? 'Wil je wisselen? Gebruik deze stap in plaats van je huidige hydraterende serum.'
      : feel === 'mixed' ? 'Begin op je wangen. Voor je neus en voorhoofd kun je minder gebruiken.'
      : 'Verdeel een dun laagje na het reinigen en laat het even intrekken voordat je crème aanbrengt.',
    link: light ? '/products/hyaluron-gel' : '/products/hydraterend-serum',
    label: light ? 'Bekijk de Hyalurongel' : 'Bekijk het Hydraterend serum',
    image: light ? '/journal-hyaluronzuur.jpg' : '/editorial-texture.jpg',
  }
}
