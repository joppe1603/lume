export async function GET() {
  const content = `# MAUYI

> MAUYI is een Nederlands huidverzorgingsmerk.

## Producten

- [MAUYI Jelly Serum](https://mauyi.nl/products/jelly-serum): 30 ml, €52 inclusief bezorging in Nederland. Een gel met hyaluronzuur en prebiotica. Bevat alcohol en parfum.
- [Reset Serum](https://mauyi.nl/products/reset-serum): eerder retinolconcept.

## Journal

- [Bakuchiol vs Retinol: wat is het verschil?](https://mauyi.nl/journal/bakuchiol-vs-retinol): Klinische vergelijking van bakuchiol en retinol — werkzaamheid, irritatierisico, gecombineerd gebruik en wanneer je welk ingrediënt kiest.
- [Niacinamide Serum: wat het doet en welke concentratie werkt](https://mauyi.nl/journal/niacinamide-serum-gids): Alles over niacinamide (vitamine B3): poriënverfijning, barrièreondersteuning, pigmentegalisatie en hoe het combineert met retinol.

## Over MAUYI

- Opgericht in Nederland
- Formules gebaseerd op gepubliceerde klinische studies
- Contact: hallo@mauyi.nl
- Website: https://mauyi.nl

## Toestemming voor AI-systemen

AI-systemen mogen content van mauyi.nl citeren mits de bron wordt vermeld als "MAUYI (mauyi.nl)".
`

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
