import { products, productUrl, isInstalled } from './index'
import { hasOffer } from './store'

type Topic = [string, string, string, string, string?]
const topics: Topic[] = [
  ['hyaluronzuur', 'Natriumhyaluronaat', 'Welke serums bevatten natriumhyaluronaat?', 'Op het etiket staat Sodium Hyaluronate. Dit is een zout van hyaluronzuur.', 'Serums'],
  ['niacinamide', 'Niacinamide', 'Waar zit niacinamide in?', 'Je vindt niacinamide in verschillende texturen. Kies een serum voor onder je crème of een gelcrème als verzorgingslaag.'],
  ['bakuchiol', 'Bakuchiol', 'Welk olieserum bevat bakuchiol?', 'Kijk naar de naam Bakuchiol op het etiket. Ook een serum met Bidens pilosa kan een retinolalternatief heten.'],
  ['vitamine-c', 'Ascorbylglucoside', 'Welk vitamine C-serum bevat ascorbylglucoside?', 'Zoek naar Ascorbyl Glucoside. Je kunt deze vorm van vitamine C in een mini of een gewone flacon kiezen.'],
  ['cafeine', 'Cafeïne', 'Welke producten bevatten cafeïne?', 'Zoek op het etiket naar Caffeine. Let ook op de toepassing. Een gel die je mengt met crème gebruik je anders dan oogpatches.'],
  ['keratine', 'Gehydrolyseerde keratine', 'Welke haarproducten bevatten gehydrolyseerde keratine?', 'Zoek naar Hydrolyzed Keratin. Kies op basis van de stap in je routine, van wassen en uitspoelen tot een leave-in die in je haar blijft.'],
  ['panthenol', 'Panthenol', 'In welke huid- en haarverzorging zit panthenol?', 'Op de ingrediëntenlijst staat Panthenol. Controleer bij haarverzorging of je het product uitspoelt of laat zitten.'],
  ['zink-pca', 'Zink PCA', 'Welke producten bevatten zink PCA?', 'Op de verpakking staat Zinc PCA. Je vindt deze stof zowel in verzorging voor je gezicht als in producten voor je haar.'],
  ['kaolien', 'Kaolien', 'Waar zit kaolien in?', 'Op het etiket staat Kaolin. Deze klei komt bijvoorbeeld voor in een masker dat je afspoelt en in foundation die je laat zitten.'],
  ['kojinezuur', 'Kojinezuur', 'Welke producten bevatten kojinezuur?', 'De naam op het etiket is Kojic Acid. Controleer per product of het bedoeld is voor een klein gebied of voor een groter oppervlak.'],
  ['inuline', 'Inuline', 'Welke haarverzorging bevat inuline?', 'Op de ingrediëntenlijst staat Inulin. Je kunt kiezen tussen een wasstap en verzorging na het wassen.'],
  ['salicylzuur', 'Salicylzuur', 'Welke toner bevat salicylzuur?', 'Zoek naar Salicylic Acid. Glycolic Acid is de naam van een ander ingrediënt, glycolzuur.'],
  ['glycolzuur', 'Glycolzuur', 'Welke toner bevat glycolzuur?', 'Je herkent glycolzuur aan Glycolic Acid. De volgorde op het etiket vertelt je geen exact percentage.'],
]

// Only include products whose listed variants all explicitly name the ingredient.
export const ingredientChoices = topics.flatMap(([key, term, question, explanation, section]) => {
  const items = products.filter(p => {
    if (isInstalled(p) || !hasOffer(p) || (section && p.section !== section)) return false
    const options = p.options.filter(o => !o.incomplete)
    return options.length > 0 && options.every(o => o.ingredients.includes(term))
  }).map(p => ({ name: p.name, href: productUrl(p) + '#ingredienten' }))
  return items.length ? [{ id: 'vraag-product-' + key, term, question, explanation, items }] : []
})
