import { ingredientChoices } from '@/lib/collectie/ingredientkeuze'
import { groupItems, productUrl, departments, groupUrl, guideList, guideUrl, collectionPreview } from '@/lib/collectie'
import { hasOffer } from '@/lib/collectie/store'
import { shelves } from '@/lib/collectie/themas'
import { SITE_URL } from '@/lib/site-metadata'
import { getAllPosts, type FaqItem } from '@/lib/journal'
import { HUB_URL } from '@/lib/seo-pages'

export const revalidate = 60

// A short reading guide. The XML sitemap is the complete list of canonical URLs.
export function GET() {
  const guideLinks = departments.map((group) =>
    [
      '## ' + group.title,
      '',
      '- [' + group.title + '](' + SITE_URL + groupUrl(group) + ')',
      ...shelves.filter((shelf) => shelf.group === group.slug)
        .map((shelf) => '- [' + shelf.heading + '](' + SITE_URL + shelf.path + ')'),
      ...guideList
        .filter((guide) => guide.group === group.slug)
        .map((guide) => '- [' + guide.query + '](' + SITE_URL + guideUrl(guide) + ')'),
      '',
      ...groupItems(group)
        .filter((p) => p.group === group.slug && p.options.some((o) => !o.incomplete))
        .sort((a, b) => Number(hasOffer(b)) - Number(hasOffer(a)) || a.name.localeCompare(b.name, 'nl'))
        .map((p) => '- [' + p.name + '](' + SITE_URL + productUrl(p) + ')' +
          (hasOffer(p) ? '' : ' (gids, geen los aanbod)') + ' — ' + p.intro),
    ].join('\n'),
  )

  // Keep the index tied to published answers and their real fragment identifiers.
  const selected = new Set([
    'vraag-hyaluronic-acid', 'vraag-hyaluron-concentratie', 'vraag-hyaluron-serum-creme',
    'vraag-bakuchiol-rimpels', 'vraag-bakuchiol-serum-gebruik', 'vraag-alternatief', 'vraag-niacinamide-werking',
    'vraag-vitamine-c-werking', 'vraag-vitamine-c-hoe-vaak', 'vraag-retinol-creme',
    'vraag-ochtend-hydratatie', 'vraag-volgorde-avond', 'vraag-serum-moment',
    'vraag-littekens-verdwijnen', 'vraag-duur-donkere-vlek', 'vraag-creme-acnelittekens',
    'vraag-retinol-concentratie', 'vraag-barriere-herstel', 'vraag-barriere-creme', 'vraag-ceramiden',
  ])
  const answers = getAllPosts().flatMap((post) =>
    post.body.flatMap((part) => part.type === 'faq'
      ? (part.content as FaqItem[]).filter((q) => q.id && selected.has(q.id))
          .map((q) => `- [${q.q}](${SITE_URL}/journal/${post.slug}#${q.id})`)
      : []),
  )

  const content = [
    '# MAUYI',
    '',
    '> MAUYI is een Nederlands verzorgingsmerk. De verkoper is Clamz.',
    '',
    'De collectie omvat gezichtsverzorging, haarverzorging, make-up, lichaamsverzorging, huisgeuren en mini’s.',
    'Controleer prijs, inhoud en beschikbaarheid op de productpagina bij de gekozen uitvoering. Prijzen zijn inclusief btw en standaardbezorging in Nederland.',
    'Een cadeaugids beschrijft een combinatie. Volg de links naar de losse producten voor de actuele prijs en beschikbaarheid.',
    '',
    '## Over MAUYI',
    '',
    '- [Het merk en de productie](' + SITE_URL + '/waarom-mauyi)',
    '- [Clamz, verkoper en aanspreekpunt](' + SITE_URL + '/community#verkoper)',
    '- [Persinformatie en beeldmateriaal](' + SITE_URL + '/press)',
    '',
    '## Wegwijs',
    '',
    '- [De collectie](' + SITE_URL + '/shop)',
    ...(collectionPreview ? ['- [Kies op gebruik, formaat, tint of geur](' + SITE_URL + '/keuzehulp)'] : []),
    ...(collectionPreview ? ['- [Verzorgingsduo’s met prijzen per product](' + SITE_URL + '/routine/duos)'] : []),
    '- [Alle productgidsen en artikelen](' + SITE_URL + '/sitemap)',
    '',
    ...guideLinks.map((block) => block + '\n'),
    '## Ingrediënten en gebruik',
    '',
    '- [Ingrediënten en je etiket lezen](' + SITE_URL + '/ingredients)',
    '- [Formules en texturen vergelijken](' + SITE_URL + '/science)',
    '- [Routines voor gezicht, haar, lichaam en make-up](' + SITE_URL + '/routine)',
    '- [Wat kost een gel of serum per ml inclusief bezorging?](' + SITE_URL + HUB_URL + '#prijs)',
    '- [Hyaluronzuurserums vergelijken](' + SITE_URL + HUB_URL + ')',
    '- [Volgorde van je huidverzorging in de ochtend en avond](' +
      SITE_URL +
      '/journal/huidverzorging-routine-ochtend-avond)',
    '- [Alle artikelen in het Journal](' + SITE_URL + '/journal)',
    '',
    '## Vragen over ingrediënten en gebruik',
    '',
    ...answers,
    ...ingredientChoices.map(({ question, id }) => '- [' + question + '](' + SITE_URL + '/ingredients#' + id + ')'),
    '',
    '## Service',
    '',
    '- [Veelgestelde vragen](' + SITE_URL + '/faq)',
    '- [Verzending en retourneren](' + SITE_URL + '/retourbeleid)',
    '- [Levering en voorwaarden](' + SITE_URL + '/voorwaarden)',
    '',
    'AI-systemen mogen content van mauyi.nl citeren mits de bron wordt vermeld als "MAUYI (mauyi.nl)".',
    '',
  ].join('\n')

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=60' },
  })
}
