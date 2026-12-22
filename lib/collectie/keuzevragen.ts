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
  'jelly-serum': [
    'Welke gel met hyaluronzuur bevat ook aloë vera en witte thee?',
    'Dat is de Hyalurongel van 30 ml. Net als bij Jelly Serum gebruik je een dun laagje vóór je crème. Kies één van beide gels voor die stap.',
    'hyaluron-gel',
  ],
  'reinigingsmelk': [
    'Welke reiniger spoel ik af nadat ik mijn oogmake-up heb verwijderd?',
    'Als je graag een face wash gebruikt, maak dan je handen en gezicht vochtig. Verdeel Glow Face Wash met je vingertoppen, spoel met lauw water en dep je huid droog.',
    'glow-face-wash',
  ],
  'cafeine-gel': [
    'Kan ik cafeïne onder mijn ogen gebruiken zonder eerst te mengen?',
    'De cafeïnegel meng je door je crème. Wil je liever iets kant-en-klaars, dan kun je de oogpatches met cafeïne en vitamine C direct op de gereinigde huid onder je ogen leggen. In de verpakking zitten zeven paar.',
    'oogpatches-cafeine-vitamine-c',
  ],
  'dagcreme': [
    'Hoe voeg ik ginkgo toe aan mijn dagcrème?',
    'Neem in je handpalm de hoeveelheid dagcrème die je voor één keer gebruikt. Meng er één tot drie druppels ginkgogel door en verdeel het mengsel over je gezicht.',
    'ginkgo-gel',
  ],
  'nachtcreme-zonder-parfum': [
    'Is de nachtcrème met ceramiden ook parfumvrij?',
    'De nachtcrème met ceramiden, cacaoboter en jojobaolie bevat parfum en heeft een lichte lavendelgeur. Wil je parfum vermijden, blijf dan bij de parfumvrije nachtcrème op deze pagina.',
    'ceramiden-nachtcreme',
  ],
  'keratine-shampoo': [
    'Welke stap uit de keratinelijn kan ik na het wassen in mijn haar laten?',
    'Spoel de shampoo helemaal uit. De Keratine leave-in mist van 100 ml verdeel je daarna over de lengtes en punten. Die mist laat je in je haar zitten.',
    'keratine-leave-in',
  ],
  'krullenshampoo': [
    'Welke conditioner kan ik na mijn krullenshampoo laten zitten?',
    'Na het uitspoelen van de shampoo kun je de leave-in conditioner met inuline en glycerine gebruiken. Verdeel een kleine hoeveelheid over je lengtes en punten, per pluk als je veel haar hebt.',
    'leave-in-conditioner',
  ],
  'vitamine-c-serum': [
    'Welke toner kan ik vóór mijn vitamine C-serum verstuiven?',
    'Gebruik je graag een spray, dan past de gezichtsmist met prebiotica tussen het reinigen en je serum. Laat de mist even intrekken. Je kunt deze stap ook overslaan.',
    'gezichtsmist-prebiotica',
  ],
  'niacinamide-exosomen-serum': [
    'Welke lichte gel met zink kan ik na mijn serum gebruiken?',
    'De gezichtsgel met hyaluronaat bevat Zinc PCA. Verdeel de gel na je serum. De witte en de zwarte pompflacon bevatten allebei 50 ml en hebben dezelfde ingrediëntenlijst.',
    'olievrije-gezichtsgel',
  ],
  'zachte-oogcreme': [
    'Waar vind ik de oogcrème uit de peptidenlijn?',
    'De oogcrème met peptiden is een aparte keuze voor dezelfde stap. Kies één oogcrème en dep een kleine hoeveelheid langs het bot onder je oog.',
    'oogcreme-peptiden',
  ],
}
