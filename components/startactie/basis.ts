// The three products in De Basis, named for use inside a sentence.
export const basisNames: Record<string, string> = {
  'sensitive-skin-face-body-cleanser-4': 'de gezichts- en lichaamsreiniger',
  'peptide-ageless-am-pm-cream-o7VB3': 'de peptidencrème',
  '3-in-1-curly-hair-treatment': 'de 3-in-1 krullenverzorging',
}
export const names = (ids: string[]) => new Intl.ListFormat('nl').format(ids.map((id) => basisNames[id]))
