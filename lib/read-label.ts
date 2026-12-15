// Intentionally small dictionary. Match full INCI entries only, never infer
// concentrations, fragrance-free status, suitability or safety from a non-match.
const terms = [
  {
    name: 'Hyaluronzuur',
    labels: [
      'Hyaluronic Acid',
      'Sodium Hyaluronate',
      'Hydrolyzed Hyaluronic Acid',
      'Hydrolyzed Sodium Hyaluronate',
      'Sodium Hyaluronate Crosspolymer',
      'Potassium Hyaluronate',
      'Sodium Acetylated Hyaluronate',
      'Hyaluronzuur',
    ],
  },
  { name: 'Andere vochtbinders', labels: ['Glycerin', 'Glycerine', 'Sodium PCA'] },
  { name: 'Parfum of aroma', labels: ['Parfum', 'Fragrance', 'Aroma', 'Perfume'] },
  {
    name: 'Apart vermelde geurstoffen',
    labels: [
      'Limonene',
      'Linalool',
      'Citral',
      'Geraniol',
      'Benzyl Salicylate',
      'Citronellol',
      'Eugenol',
      'Linalyl Acetate',
      'Coumarin',
      'Pinene',
    ],
  },
  { name: 'Patchoeli-olie', labels: ['Pogostemon Cablin Oil', 'Pogostemon Cablin Leaf Oil'] },
  { name: 'Alcohol of Alcohol Denat.', labels: ['Alcohol', 'Alcohol Denat', 'Ethanol'] },
]
function normalized(v: string) {
  return v
    .toLowerCase()
    .replace(/^(\s*(ingrediënten|ingredienten|ingredients|inci|bestanddelen)\s*[:\-]\s*)/, '')
    .replace(/[*†‡➀-➉①-⑨¹²³⁰⁴-⁹.]+$/, '')
    .trim()
    .replace(/\s+/g, ' ')
}
export function readLabel(value: string) {
  const tokens = new Set(
    value
      .slice(0, 6000)
      .replace(/\(([^()]*)\)/g, ',$1,')
      .split(/[,;\/|\n•·]/)
      .map((v) => normalized(v.trim()))
      .filter(Boolean),
  )
  return terms
    .map((g) => ({ name: g.name, labels: g.labels.filter((l) => tokens.has(normalized(l))) }))
    .filter((g) => g.labels.length)
}
