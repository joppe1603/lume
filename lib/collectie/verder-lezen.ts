// One contextual guide after the product questions. Never alter the buy button or the selected variant.
type ReadingLink = readonly [path: string, label: string]
const byItem = new Map<string, ReadingLink>()
function recommend(slugs: string, path: string, label: string) {
  for (const slug of slugs.split(' ')) byItem.set(slug, [path, label])
}

recommend(
  'oogcreme-mannen cafeine-gel glow-oogcreme hydrogel-oogpatches oogcreme-peptiden gladmakende-oogcreme oogpatches-cafeine-vitamine-c oogserum-retinol-alternatief frisse-oogpatches zachte-oogcreme',
  '/shop/gezicht/oogverzorging#vergelijken',
  'Vergelijk oogcrèmes, serums en patches',
)
recommend(
  'aha-peeling kleimasker gezicht-hand-scrub vulkanische-scrub',
  '/shop/gezicht/maskers-en-scrubs#vergelijken',
  'Vergelijk maskers, scrubs en peelings',
)
recommend(
  'clarifying-gel gezichtsgel-zink olievrije-gezichtsgel',
  '/hyaluronzuur-serum/vette-huid#vraag-vette-huid-serum',
  'Welke textuur past bij een glimmende huid?',
)
recommend(
  'centella-pdrn-serum glow-serum peptidenserum mini-peptidenserum mini-glow-serum',
  '/journal/skincare-routine-volgorde#vraag-serum-gebruik',
  'Hoe gebruik je een serum onder je crème?',
)
recommend(
  'retinol-alternatief-creme retinol-alternatief-serum olieserum-retinol-alternatief',
  '/journal/bidens-pilosa-of-bakuchiol',
  'Bidens pilosa of bakuchiol? Vergelijk beide serums',
)
recommend(
  'rijke-dagverzorging rijke-creme-zonder-parfum',
  '/journal/droge-huid-routine-verzorging#vraag-routine-droog',
  'Hoe bouw je een routine voor een droge huid op?',
)
recommend(
  'dagcreme lichte-dagcreme',
  '/journal/zonnebescherming-skincare-routine#vraag-spf-volgorde',
  'Waar komt zonnebrand in je ochtendroutine?',
)
recommend(
  'gelcreme-niacinamide',
  '/hyaluronzuur-serum/met-niacinamide#vraag-hyaluron-niacinamide',
  'Wanneer breng je niacinamide en hyaluronzuur aan?',
)
recommend(
  'gezicht-lichaam-reiniger hand-en-bodywash haar-en-bodywash',
  '/journal/huidbarriere-herstellen#vraag-barriere-douche',
  'Hoe voorkom je een trekkerig gevoel na het douchen?',
)
recommend(
  'gezichtscreme-hyaluronzuur lipmasker-hyaluronzuur',
  '/journal/hyaluronzuur-serum-gids#vraag-hyaluronic-acid',
  'Wat is hyaluronzuur en hoe herken je het?',
)
recommend(
  'kojinezuur-gezichtscreme kojinezuur-plaatselijk',
  '/journal/pigmentvlekken-verminderen-serum',
  'Wat is het verschil tussen een vlekje en een litteken?',
)
recommend(
  'gezichtscreme-zonder-parfum nachtcreme-zonder-parfum nachtverzorging mini-nachtcreme',
  '/journal/huidverzorging-routine-ochtend-avond#vraag-creme-ochtend-avond',
  'Kun je dezelfde crème ’s ochtends en ’s avonds gebruiken?',
)
recommend(
  'gezichtsmist-prebiotica zuiverende-toner glycolzuur-toner',
  '/shop/gezicht/toners#vergelijken',
  'Vergelijk toners en gezichtsmist',
)
recommend(
  'ginkgo-gel peptidencreme mini-peptidencreme lichte-gezichtscreme',
  '/hyaluronzuur-serum/serum-of-creme#vraag-serum-dagcreme',
  'Wat is het verschil tussen een serum en een crème?',
)
recommend(
  'glow-face-wash reinigingsschuim reinigingsmelk',
  '/journal/huidbarriere-herstellen#vraag-barriere-versterken',
  'Waar let je op bij het wassen van je gezicht?',
)
recommend(
  'hyaluron-gel hydraterend-serum jelly-serum',
  '/journal/hyaluronzuur-serum-gids#vraag-hyaluron-concentratie',
  'Wat zegt een percentage hyaluronzuur?',
)
recommend(
  'hydraterende-toner',
  '/journal/skincare-routine-volgorde#vraag-toner-volgorde',
  'Eerst een toner of eerst een serum?',
)
recommend(
  'micellair-water tweefasen-makeup-remover olie-naar-melk mini-olie-naar-melk',
  '/shop/gezicht/reiniging#vergelijken',
  'Vergelijk reinigers en make-upremovers',
)
recommend(
  'gezichtsolie voedende-gezichtsolie',
  '/shop/gezicht/gezichtsolie#vergelijken',
  'Welke gezichtsolie past in je routine?',
)
recommend(
  'ceramiden-nachtcreme',
  '/journal/huidbarriere-herstellen#vraag-vochtverlies',
  'Hoe houdt een crème vocht vast?',
)
recommend(
  'reinigingsgel-onzuivere-huid',
  '/journal/porieen-verkleinen-tips#vraag-porien-reinigen',
  'Hoe reinig je een glimmende neus?',
)
recommend(
  'niacinamide-exosomen-serum',
  '/journal/niacinamide-serum-gids#vraag-vitamine-c-niacinamide',
  'Kun je niacinamide en vitamine C combineren?',
)
recommend(
  'teintserum mini-teintserum',
  '/hyaluronzuur-serum/onder-make-up',
  'Hoe draag je een serum onder make-up?',
)
recommend(
  'vitamine-c-serum mini-vitamine-c',
  '/journal/vitamine-c-serum-gids#vraag-vitamine-c-hoe-vaak',
  'Hoe vaak gebruik je vitamine C?',
)
recommend(
  'krullenverzorging-3-in-1 citrus-conditioner glansconditioner-vetiver keratine-haarmasker keratine-leave-in keratine-conditioner leave-in-conditioner mini-keratine-conditioner mini-keratine-masker',
  '/shop/haar/conditioners#vergelijken',
  'Vergelijk conditioners, haarmaskers en leave-ins',
)
recommend(
  'droogshampoo glansshampoo-vetiver hydraterende-shampoo keratine-shampoo krullenshampoo shampoo-gevoelige-hoofdhuid mini-keratine-shampoo',
  '/shop/haar/shampoo#vergelijken',
  'Vergelijk shampoos voor jouw haartype',
)
recommend(
  'hoofdhuid-serum rozemarijn-haarolie hoofdhuid-scrub',
  '/shop/haar/hoofdhuid#vergelijken',
  'Vergelijk olie, scrub en serum voor de hoofdhuid',
)
recommend(
  'flexibele-haargel haarspray krullenmist',
  '/shop/haar/styling#vergelijken',
  'Vergelijk krullenmist, gel en haarspray',
)
recommend(
  'babyshampoo baby-bodylotion baby-wasgel baby-wasschuim',
  '/shop/lichaam/babyverzorging#vergelijken',
  'Vergelijk babyverzorging voor in en na het bad',
)
recommend(
  'bodycreme-ureum-panthenol bodycreme-gevoelige-huid',
  '/journal/droge-huid-routine-verzorging#vraag-body-droog',
  'Wat past bij een heel droge lichaamshuid?',
)
recommend(
  'badzout',
  '/shop/lichaam#uitvoeringen-blok',
  'Vergelijk de vier geuren van het badzout',
)
recommend(
  'bruisbal',
  '/routine/lichaam',
  'Welke verzorging gebruik je na het bad?',
)
recommend(
  'deodorant-roller',
  '/ingredients#etiketcheck',
  'Hoe herken je geurstoffen op het etiket?',
)
recommend(
  'omega-lichaamsolie lichaamsserum',
  '/shop/lichaam/bodycreme-en-olie#vergelijken',
  'Vergelijk bodyserum, crème en olie',
)
recommend(
  'handcreme',
  '/journal/huidbarriere-herstellen#vraag-vochtverlies',
  'Hoe helpt een crème om vocht vast te houden?',
)
recommend(
  'foundation-peptiden cc-stick-ceramiden concealer',
  '/journal/zonnebescherming-skincare-routine#vraag-spf-volgorde',
  'Komt zonnebrand voor of na je make-up?',
)
recommend(
  'mascara matte-lippenstift',
  '/routine/avond',
  'Hoe verwijder je make-up aan het einde van de dag?',
)
recommend(
  'geurkaars-sojawas',
  '/shop/huis#uitvoeringen-blok',
  'Bekijk alle geuren van de kaarsen',
)

export const furtherReading = (slug: string) => byItem.get(slug)
