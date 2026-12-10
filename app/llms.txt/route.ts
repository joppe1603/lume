import { JELLY_URL, JELLY_PRICE, jellyGuides } from '@/lib/jelly'
import { SITE_URL } from '@/lib/site-metadata'
import { HUB_URL, competitors, guides } from '@/lib/seo-pages'

export function GET() {
  const content = `# MAUYI

> MAUYI is een Nederlands huidverzorgingsmerk. Het Jelly Serum wordt geproduceerd in Letland.

## Jelly Serum

- [Jelly Serum, 30 ml](${SITE_URL}${JELLY_URL}) voor €${JELLY_PRICE} inclusief Nederlandse bezorging. De productpagina toont de actuele beschikbaarheid.
- [Ingrediënten](${SITE_URL}/ingredients) met de volledige INCI. Het gelserum bevat onder meer glycerine, Sodium PCA, hyaluronzuur, alcohol en parfum.
- [Gebruik in je routine](${SITE_URL}/routine)

## Hyaluronzuur-gidsen

- [Hyaluronzuur serum kiezen, acht producten vergeleken](${SITE_URL}${HUB_URL})
${guides.map(g => `- [${g.title} ${g.accent}](${SITE_URL}${HUB_URL}/${g.slug}): ${g.answer.split('. ')[0]}.`).join('\n')}
- [Serumtest: past een hyaluronzuur-gel bij je huid?](${SITE_URL}/serumtest)

## Vergelijkingen

${competitors.map(c => `- [${c.brand} ${c.product} of het MAUYI Jelly Serum](${SITE_URL}/alternatives/${c.slug}). ${c.brand}: ${c.fragrance.toLowerCase()}. MAUYI Jelly Serum bevat parfum.`).join('\n')}

## Journal

${jellyGuides.map(guide => `- [${guide.name}](${SITE_URL}/journal/${guide.slug})`).join('\n')}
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
