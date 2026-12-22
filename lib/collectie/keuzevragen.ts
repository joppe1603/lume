// One concrete choice per page. The same answer appears in the shop, search and page metadata.
type Choice = [question: string, answer: string, destination: string]
export const choiceQuestions: Partial<Record<string, Choice>> = {
  'hyaluron-gel': [
    'Welke gel met hyaluronzuur kan ik ook als duo kopen?',
    'Jelly Serum is er als losse flacon, duo en trio. Elke flacon bevat 30 ml. De gel bevat glycerine en natriumhyaluronaat en gaat onder je crème.',
    'jelly-serum',
  ],
  'micellair-water': [
    'Wat als ik mijn gezicht liever was zonder wattenschijfjes?',
    'Met Glow Face Wash gebruik je je vingertoppen. Maak je handen en gezicht vochtig, verdeel de reiniger en spoel af met lauw water. De formule bevat melkzuur en glycerine.',
    'glow-face-wash',
  ],
  reinigingsschuim: [
    'Is er ook een gezichtsreiniger met een geltextuur?',
    'Clarifying Gel is een reinigingsgel met glycerine en parfum. Je verdeelt de gel over een vochtige huid en spoelt hem af, net als het schuim.',
    'clarifying-gel',
  ],
  peptidenserum: [
    'Hoe herken ik het serum met spicules?',
    'Bij het Centella PDRN Serum vind je de kleine sponsnaaldjes op het etiket als Hydrolyzed Sponge. Dep het serum na het reinigen op een volledig droge huid en volg de gebruiksaanwijzing op de verpakking.',
    'centella-pdrn-serum',
  ],
  'oogpatches-cafeine-vitamine-c': [
    'Kan ik cafeïne ook door mijn oogcrème mengen?',
    'Daarvoor is er een aparte cafeïnegel. Meng één tot drie druppels met de hoeveelheid oogcrème die je voor één keer gebruikt. De patches zelf leg je rechtstreeks onder je ogen.',
    'cafeine-gel',
  ],
  'gelcreme-niacinamide': [
    'Kan ik ginkgo toevoegen aan mijn eigen gezichtscrème?',
    'Gebruik daarvoor de losse ginkgogel. Meng één tot drie druppels in je handpalm met de hoeveelheid crème voor één keer. De gelcrème met niacinamide bevat al ginkgo.',
    'ginkgo-gel',
  ],
  'voedende-gezichtsolie': [
    'Welke gezichtsolie bevat ook avocado- en abrikozenpitolie?',
    'De multifunctionele gezichtsolie van 30 ml combineert avocado- en abrikozenpitolie met jojobaolie en zoete amandelolie. Beide gezichtsoliën bevatten jojoba en amandel.',
    'gezichtsolie',
  ],
  concealer: [
    'Wat breng ik onder mijn concealer aan?',
    'Als je graag een crème onder je concealer gebruikt, dep dan een klein beetje Glow oogcrème onder je ogen. Laat de crème intrekken voordat je de concealer aanbrengt.',
    'glow-oogcreme',
  ],
  'hydrogel-oogpatches': [
    'Wat kan ik rond mijn ogen gebruiken als ik geen tijd heb voor patches?',
    'Kies een oogcrème die je laat zitten. Dep een kleine hoeveelheid langs het bot onder je oog en laat de crème intrekken voordat je make-up aanbrengt.',
    'gladmakende-oogcreme',
  ],
  'vulkanische-scrub': [
    'Hoe verzorg ik alleen mijn T-zone zonder te scrubben?',
    'Een kleimasker met kaolien kun je plaatselijk gebruiken op je voorhoofd, neus en kin. Breng het aan op een schone, droge huid. Spoel het na vijf tot tien minuten af met lauw water.',
    'kleimasker',
  ],
  handcreme: [
    'Welke scrub kan ik voor mijn handen én gezicht gebruiken?',
    'De scrub met kojinezuur is voor beide bedoeld. Masseer hem zacht over de vochtige huid, spoel af en dep droog. Breng daarna je handcrème aan op je handen.',
    'gezicht-hand-scrub',
  ],
  'bodycreme-gevoelige-huid': [
    'Welke bodycrème bevat hydroxyethylureum en panthenol?',
    'De bodycrème in de groene of amberkleurige fles bevat beide ingrediënten. Op de ingrediëntenlijst herken je ze aan Hydroxyethyl Urea en Panthenol.',
    'bodycreme-ureum-panthenol',
  ],
}
