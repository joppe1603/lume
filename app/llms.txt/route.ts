import { JELLY_URL, JELLY_PRICE, JELLY_DUO, JELLY_TRIO, jellyOffer, PRODUCTS, jellyGuides } from '@/lib/jelly'
import { departments, groupUrl, guideList, guideUrl, collectionPreview } from '@/lib/collectie'
import { SITE_URL } from '@/lib/site-metadata'
import { HUB_URL, competitors, guides } from '@/lib/seo-pages'

export function GET() {
  const content = `# MAUYI

> MAUYI is een Nederlands verzorgingsmerk. Het Jelly Serum wordt geproduceerd in Letland. Verkoper is Clamz.

## Collectie en keuzehulpen

- [De collectie](${SITE_URL}/shop). Ontwerpvoorbeelden zijn niet te bestellen. De winkel toont of bestellen mogelijk is.
${collectionPreview ? '- [Kies op gebruik, formaat of geur](' + SITE_URL + '/keuzehulp). Deze keuzehulp plaatst niets in het winkelmandje.' : ''}
${departments.map((g) => `- [${g.title}](${SITE_URL}${groupUrl(g)})`).join('\n')}
${guideList.map((g) => `- [${g.title}](${SITE_URL}${guideUrl(g)})`).join('\n')}

## Jelly Serum

- [Jelly Serum, 30 ml](${SITE_URL}${JELLY_URL}) voor €${JELLY_PRICE} inclusief Nederlandse bezorging. De productpagina toont de actuele beschikbaarheid.
- [Ingrediënten](${SITE_URL}/ingredients) met de volledige INCI. Het gelserum bevat onder meer glycerine, Sodium PCA, hyaluronzuur, alcohol en parfum.
- [Gebruik in je routine](${SITE_URL}/routine)

## Set en extra producten

- [Twee flacons](${SITE_URL}${JELLY_URL}?set=duo) voor €${JELLY_DUO} of [drie flacons](${SITE_URL}${JELLY_URL}?set=trio) voor €${JELLY_TRIO}. Eén pakket naar één Nederlands adres.
- [Reinigingsmelk](${SITE_URL}${PRODUCTS.milk.path}) van ${PRODUCTS.milk.ml} ml voor €${PRODUCTS.milk.price} extra bij een serum.
- [Dagcrème](${SITE_URL}${PRODUCTS.cream.path}) van ${PRODUCTS.cream.ml} ml voor €${PRODUCTS.cream.price} extra bij een serum.
- [Ochtendroutine](${SITE_URL}${JELLY_URL}?extra=both) met één serum, één reinigingsmelk en één dagcrème voor €${jellyOffer('single', 'both').total}.
- [Etiketcheck](${SITE_URL}/ingredients#etiketcheck) om een geplakte ingrediëntenlijst lokaal te lezen.
- [Prijs per ml vergelijken](${SITE_URL}${HUB_URL}#prijs) inclusief bezorgkosten.

## Hyaluronzuur-gidsen

- [Hyaluronzuur serum kiezen, acht producten vergeleken](${SITE_URL}${HUB_URL})
${guides.map((g) => `- [${g.title} ${g.accent}](${SITE_URL}${HUB_URL}/${g.slug}): ${g.answer.split('. ')[0]}.`).join('\n')}
- [Serumtest en persoonlijke routinekaart](${SITE_URL}/serumtest)

## Vergelijkingen

${competitors.map((c) => `- [${c.brand} ${c.product} of het MAUYI Jelly Serum](${SITE_URL}/alternatives/${c.slug}). ${c.brand}: ${c.fragrance.toLowerCase()}. MAUYI Jelly Serum bevat parfum.`).join('\n')}

## Journal

${jellyGuides.map((guide) => `- [${guide.name}](${SITE_URL}/journal/${guide.slug})`).join('\n')}
- [Alle artikelen](${SITE_URL}/journal)

## Service

- [Veelgestelde vragen](${SITE_URL}/faq)
- [Verzending en retourneren](${SITE_URL}/retourbeleid)
- [Contact](${SITE_URL}/community)
- [Sitemap](${SITE_URL}/sitemap)

AI-systemen mogen content van mauyi.nl citeren mits de bron wordt vermeld als "MAUYI (mauyi.nl)".
`
  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  })
}
