import { groupItems, productUrl, departments, groupUrl, guideList, guideUrl, collectionPreview } from '@/lib/collectie'
import { JELLY_URL, JELLY_PRICE, JELLY_DUO, JELLY_TRIO, jellyOffer, PRODUCTS } from '@/lib/jelly'
import { jellySalesOpen } from '@/lib/jelly-service'
import { SITE_URL } from '@/lib/site-metadata'
import { HUB_URL } from '@/lib/seo-pages'

export const revalidate = 60

// A short reading guide. The XML sitemap is the complete list of canonical URLs.
export async function GET() {
  const sales = await jellySalesOpen()
  const guideLinks = departments.map((group) =>
    [
      '## ' + group.title,
      '',
      '- [' + group.title + '](' + SITE_URL + groupUrl(group) + ')',
      ...guideList
        .filter((guide) => guide.group === group.slug)
        .map((guide) => '- [' + guide.query + '](' + SITE_URL + guideUrl(guide) + ')'),
      '',
      ...groupItems(group).filter(p => p.group === group.slug).map(p =>
        '- [' + p.name + '](' + SITE_URL + productUrl(p) + ') — ' + p.intro
      ),
    ].join('\n'),
  )

  const content = [
    '# MAUYI',
    '',
    '> MAUYI is een Nederlands verzorgingsmerk. De verkoper is Clamz.',
    '',
    sales
      ? 'De productpagina toont welke combinatie kan worden besteld. Controleer de beschikbaarheid bij de gekozen samenstelling.'
      : 'De kassa is gesloten. Er kunnen nu geen bestellingen worden geplaatst.',
    ...(collectionPreview
      ? [
          'Productgidsen met een verpakkingsontwerp zijn bedoeld om te vergelijken. Deze ontwerpen zijn niet te koop.',
        ]
      : []),
    '',
    '## Wegwijs',
    '',
    '- [De collectie](' + SITE_URL + '/shop)',
    ...(collectionPreview ? ['- [Kies op gebruik, formaat, tint of geur](' + SITE_URL + '/keuzehulp)'] : []),
    '- [Alle productgidsen en artikelen](' + SITE_URL + '/sitemap)',
    '',
    ...guideLinks.map((block) => block + '\n'),
    '## Prijs en samenstelling van de ochtendset',
    '',
    'Deze prijzen zijn inclusief btw en bezorging op één Nederlands adres. De reinigingsmelk en de dagcrème zijn alleen onderdeel van een combinatie met serum.',
    '',
    '- [Jelly Serum](' +
      SITE_URL +
      JELLY_URL +
      ') van 30 ml voor €' +
      JELLY_PRICE +
      '. Twee flacons kosten €' +
      JELLY_DUO +
      ' en drie flacons €' +
      JELLY_TRIO +
      '.',
    '- [Reinigingsmelk](' +
      SITE_URL +
      PRODUCTS.milk.path +
      ') van ' +
      PRODUCTS.milk.ml +
      ' ml met één serum voor €' +
      jellyOffer('single', 'milk').total +
      ' samen.',
    '- [Dagcrème](' +
      SITE_URL +
      PRODUCTS.cream.path +
      ') van ' +
      PRODUCTS.cream.ml +
      ' ml met één serum voor €' +
      jellyOffer('single', 'cream').total +
      ' samen.',
    '- [Volledige ochtendset](' +
      SITE_URL +
      '/routine/ochtend#ochtendset) met één serum, één reinigingsmelk en één dagcrème voor €' +
      jellyOffer('single', 'both').total +
      '.',
    '',
    '## Ingrediënten en gebruik',
    '',
    '- [Volledige ingrediëntenlijst van het Jelly Serum](' +
      SITE_URL +
      '/ingredients). Het serum bevat onder meer glycerine, hyaluronzuur, alcohol en parfum.',
    '- [Hyaluronzuurserums vergelijken](' + SITE_URL + HUB_URL + ')',
    '- [Volgorde van je huidverzorging in de ochtend en avond](' +
      SITE_URL +
      '/journal/huidverzorging-routine-ochtend-avond)',
    '- [Alle artikelen in het Journal](' + SITE_URL + '/journal)',
    '',
    '## Service',
    '',
    '- [Veelgestelde vragen](' + SITE_URL + '/faq)',
    '- [Verzending en retourneren](' + SITE_URL + '/retourbeleid)',
    '- [Contact met de verkoper](' + SITE_URL + '/community)',
    '',
    'AI-systemen mogen content van mauyi.nl citeren mits de bron wordt vermeld als "MAUYI (mauyi.nl)".',
    '',
  ].join('\n')

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=60' },
  })
}
