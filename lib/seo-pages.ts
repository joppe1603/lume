/**
 * Content for the search landing pages. One record = one indexable URL.
 * Rule of thumb for new entries: answer the search question in the first two sentences,
 * say when the Jelly Serum is NOT the right pick, and never claim something the label can't back up.
 */

export type SeoSection = { h: string, p: string[] }
export type SeoFaq = { q: string, a: string }
export type SeoGuide = {
  slug: string
  keyword: string
  title: string
  accent: string
  metaTitle: string
  description: string
  answer: string
  sections: SeoSection[]
  fit: { yes: string[], no: string[] }
  faq: SeoFaq[]
  image: string
}

export const HUB_URL = '/hyaluronzuur-serum'

export const guides: SeoGuide[] = [
  {
    slug: 'ochtend-of-avond',
    keyword: 'wanneer hyaluronzuur gebruiken',
    title: 'Hyaluronzuur: ochtend',
    accent: 'of avond?',
    metaTitle: 'Hyaluronzuur ochtend of avond gebruiken? Zo past het in je routine',
    description: 'Hyaluronzuur kun je ochtend én avond gebruiken. Lees wanneer het het meest oplevert, op welke huid je het aanbrengt en waar het in je volgorde hoort.',
    answer: 'Allebei. Hyaluronzuur is geen actief ingrediënt dat je moet doseren zoals retinol of zuren, dus je kunt het twee keer per dag gebruiken. In de ochtend breng je het aan vóór je crème en zonbescherming, in de avond vóór je nachtcrème.',
    sections: [
      { h: 'Waarom het moment minder uitmaakt dan de volgorde', p: [
        'Hyaluronzuur bindt water. Het doet dat ’s ochtends net zo goed als ’s avonds. Wat wél uitmaakt: het moet onder een crème zitten. Zonder afsluitende laag verdampt een deel van het vocht weer, zeker in een droge, verwarmde kamer.',
        'De vaste regel is dus: reinigen, serum, crème. In de ochtend sluit je af met SPF.',
      ] },
      { h: 'Breng het aan op een licht vochtige huid', p: [
        'Na het reinigen hoef je je gezicht niet helemaal droog te deppen. Een licht vochtige huid neemt een gel makkelijker op en je hebt minder product nodig.',
        'Een dunne laag is genoeg. Voelt je huid na een minuut plakkerig, dan heb je te veel gebruikt.',
      ] },
      { h: 'Gebruik je ook retinol of vitamine C?', p: [
        'Vitamine C gebruik je meestal in de ochtend, retinol in de avond. Hyaluronzuur past bij allebei. Breng eerst het actieve serum aan, laat het even intrekken, en daarna de hydraterende gel. Bij een gevoelige huid kan het andersom prettiger zijn: eerst de gel als buffer.',
      ] },
    ],
    fit: {
      yes: ['Je wilt één hydraterende stap die je ochtend en avond kunt gebruiken', 'Je houdt van een lichte gel onder je crème'],
      no: ['Je zoekt een product dat je crème vervangt: een serum doet dat niet', 'Je vermijdt parfum: het Jelly Serum bevat geurstoffen'],
    },
    faq: [
      { q: 'Kan ik hyaluronzuur elke dag gebruiken?', a: 'Ja. Hyaluronzuur is mild en kan ochtend en avond, elke dag. Breng het altijd aan vóór je crème.' },
      { q: 'Moet ik hyaluronzuur afsluiten met een crème?', a: 'Ja, dat is aan te raden. De crème houdt het vocht in de huid vast. Zonder crème kan een deel weer verdampen.' },
      { q: 'Komt hyaluronzuur voor of na vitamine C?', a: 'Meestal na. Eerst het actieve serum met vitamine C, dan de hydraterende gel, dan je crème en SPF.' },
    ],
    image: '/jelly/ritueel.webp',
  },
  {
    slug: 'droge-huid',
    keyword: 'serum droge huid',
    title: 'Hyaluronzuur bij',
    accent: 'een droge huid',
    metaTitle: 'Hyaluronzuur serum voor een droge huid: wat het wel en niet doet',
    description: 'Helpt hyaluronzuur tegen een droge huid? Het verschil tussen droog en vochtarm, waarom je altijd een crème nodig hebt en hoe je laagt.',
    answer: 'Hyaluronzuur helpt een huid die te weinig vocht vasthoudt. Een droge huid mist vaak ook vet. Daarom werkt een hyaluronzuurserum bij een droge huid alleen goed met een voedende crème erover.',
    sections: [
      { h: 'Droog of vochtarm: twee verschillende dingen', p: [
        'Een vochtarme huid trekt, voelt strak na het douchen en ziet er soms dof uit, maar kan tegelijk glimmen op je T-zone. Een droge huid maakt van zichzelf weinig talg aan: schilfertjes, ruwe plekken, een huid die het hele jaar door om crème vraagt.',
        'Hyaluronzuur, glycerine en Sodium PCA zijn vochtbinders. Ze helpen bij het eerste. Voor het tweede heb je vetten nodig, zoals ceramiden, squalaan of sheaboter in je crème.',
      ] },
      { h: 'Zo laag je bij een droge huid', p: [
        'Reinig mild, zonder schuimende reiniger als je huid daarvan trekt. Breng het serum aan op een licht vochtige huid. Gebruik daarna een rijkere crème dan je gewend bent, vooral in de winter.',
        'Merk je dat je huid na een paar weken nog steeds schilfert, dan zit het probleem eerder in je crème of je reiniger dan in je serum.',
      ] },
      { h: 'Waar je op let bij een droge, gevoelige huid', p: [
        'Een droge huid is vaak ook prikkelbaarder. Alcohol en geurstoffen kunnen dan gaan prikken. Het Jelly Serum bevat allebei. Heb je eczeem of een huid die snel rood wordt, kies dan een parfumvrij serum.',
      ] },
    ],
    fit: {
      yes: ['Je huid voelt strak maar je verdraagt geurstoffen goed', 'Je wilt een lichte gel onder een rijke crème'],
      no: ['Je hebt eczeem of een huid die snel prikt', 'Je zoekt één product dat ook vet levert: neem dan een rijke crème'],
    },
    faq: [
      { q: 'Kan hyaluronzuur je huid juist uitdrogen?', a: 'Dat gebeurt soms als je het zonder crème gebruikt in droge lucht. Sluit hyaluronzuur daarom altijd af met een crème.' },
      { q: 'Is een serum genoeg voor een droge huid?', a: 'Nee. Een serum levert vocht, een droge huid heeft ook vet nodig. Gebruik daarom altijd een crème erover.' },
      { q: 'Hoe vaak gebruik ik het bij een droge huid?', a: 'Ochtend en avond, steeds gevolgd door een crème. In de winter kun je overdag een rijkere crème kiezen.' },
    ],
    image: '/jelly/textuur.webp',
  },
  {
    slug: 'met-niacinamide',
    keyword: 'hyaluronzuur en niacinamide combineren',
    title: 'Hyaluronzuur en niacinamide',
    accent: 'combineren',
    metaTitle: 'Hyaluronzuur en niacinamide combineren: volgorde en tips',
    description: 'Mag je hyaluronzuur en niacinamide samen gebruiken? Ja. Lees in welke volgorde, wanneer je moet opletten en hoe je je routine kort houdt.',
    answer: 'Ja, die combinatie is veilig en populair. Gebruik eerst het dunste product en daarna het dikkere. Bij twee waterige serums maakt de volgorde weinig uit. Wacht wel even tot de eerste laag is ingetrokken.',
    sections: [
      { h: 'Waarom ze goed samengaan', p: [
        'Niacinamide is vitamine B3. Je ziet het in serums voor een egalere huid en voor wie snel glimt. Hyaluronzuur is een vochtbinder. Ze werken niet tegen elkaar in en hebben geen speciale pH nodig.',
      ] },
      { h: 'De volgorde in de praktijk', p: [
        'Reinigen, niacinamideserum, één minuut wachten, hyaluronzuur-gel, crème. In de ochtend sluit je af met SPF.',
        'Gebruik je al een crème met niacinamide? Dan heb je geen apart niacinamideserum nodig. Minder stappen betekent minder kans op pilling en irritatie.',
      ] },
      { h: 'Wanneer je oplet', p: [
        'Hoge percentages niacinamide (10% en hoger) geven bij sommige mensen rode, warme plekken. Dat ligt dan niet aan de hyaluronzuur. Bouw op met een lager percentage als je huid zo reageert.',
      ] },
    ],
    fit: {
      yes: ['Je gebruikt al niacinamide en zoekt een hydraterende laag ernaast', 'Je wilt een gel die niet zwaar voelt in een routine met meerdere stappen'],
      no: ['Je wilt een serum mét niacinamide erin: het Jelly Serum bevat geen niacinamide', 'Je vermijdt parfum'],
    },
    faq: [
      { q: 'Wat eerst: niacinamide of hyaluronzuur?', a: 'Meestal eerst niacinamide en daarna hyaluronzuur. Bij twee waterige serums maakt het weinig uit, zolang je de crème als laatste aanbrengt.' },
      { q: 'Kan ik beide elke dag gebruiken?', a: 'Ja, zolang je huid rustig blijft. Krijg je rode plekken, verlaag dan eerst het percentage niacinamide.' },
      { q: 'Zit er niacinamide in het Jelly Serum?', a: 'Nee. Het Jelly Serum bevat hyaluronzuur, glycerine, Sodium PCA en fermentlysaat.' },
    ],
    image: '/jelly/textuur.webp',
  },
  {
    slug: 'met-retinol',
    keyword: 'hyaluronzuur en retinol',
    title: 'Hyaluronzuur en retinol',
    accent: 'samen gebruiken',
    metaTitle: 'Hyaluronzuur en retinol samen gebruiken: zo voorkom je een trekkerige huid',
    description: 'Retinol droogt uit, hyaluronzuur helpt vocht vasthouden. Lees hoe je ze combineert, in welke volgorde en waarom de crème het belangrijkste is.',
    answer: 'Ze vullen elkaar goed aan. Retinol gebruik je ’s avonds en kan uitdrogen. Een hydraterende gel ervoor of erna, plus een crème, maakt de opbouwperiode vaak een stuk prettiger.',
    sections: [
      { h: 'Twee manieren om te laggen', p: [
        'Standaard: reinigen, retinol, een paar minuten wachten, hyaluronzuur-gel, crème.',
        'Bij een gevoelige huid: reinigen, hydraterende gel, retinol, crème. De gel werkt dan als buffer, zodat de retinol wat milder aankomt.',
      ] },
      { h: 'In de ochtend: alleen hydratatie en SPF', p: [
        'Retinol maakt je huid gevoeliger voor zon. Gebruik retinol daarom alleen ’s avonds. ’s Ochtends houd je het simpel: hyaluronzuur, crème, zonbescherming.',
      ] },
      { h: 'Let op bij alcohol en geur', p: [
        'Tijdens het opbouwen van retinol is je huid sneller geïrriteerd. Het Jelly Serum bevat alcohol en parfum. Prikt het in die weken, gebruik het dan alleen ’s ochtends en kies ’s avonds een parfumvrije hydratatie.',
      ] },
    ],
    fit: {
      yes: ['Je gebruikt al langer retinol en je huid is eraan gewend', 'Je zoekt een lichte hydraterende stap voor de ochtend'],
      no: ['Je bent net begonnen met retinol en je huid prikt snel', 'Je zoekt een serum mét retinol: het Jelly Serum bevat geen retinol'],
    },
    faq: [
      { q: 'Moet hyaluronzuur voor of na retinol?', a: 'Allebei kan. Na retinol is standaard. Ervoor werkt als buffer bij een gevoelige huid.' },
      { q: 'Kan ik retinol in de ochtend gebruiken?', a: 'Liever niet. Gebruik retinol ’s avonds en bescherm je huid overdag met SPF.' },
      { q: 'Helpt hyaluronzuur tegen retinol-schilfers?', a: 'Het kan de trekkerigheid verzachten. Een goede crème doet daarbij het meeste werk.' },
    ],
    image: '/jelly/ritueel.webp',
  },
  {
    slug: 'onder-make-up',
    keyword: 'serum onder make-up',
    title: 'Serum onder',
    accent: 'je make-up',
    metaTitle: 'Hyaluronzuur serum onder make-up: zo voorkom je pilling',
    description: 'Een hyaluronzuur-gel onder je foundation? Zo gebruik je de juiste hoeveelheid, hoe lang je wacht en wat je doet als je make-up gaat rollen.',
    answer: 'Een lichte gel onder make-up werkt prima als je weinig gebruikt en even wacht. De meeste pilling komt door te veel lagen of te weinig wachttijd, niet door het serum zelf.',
    sections: [
      { h: 'De volgorde', p: [
        'Reinigen, een dunne laag gel, crème, SPF, en dan pas make-up. Wacht na elke stap ongeveer een minuut. Zo laat je elke laag zich zetten.',
      ] },
      { h: 'Als je make-up gaat rollen', p: [
        'Gebruik minder product. De meeste mensen nemen te veel serum. Druk het aan met je handpalmen in plaats van het in te wrijven.',
        'Werk je met een siliconenrijke primer? Combineer die liever niet met veel waterige lagen eronder. Soms helpt het om de crème over te slaan als je SPF al hydrateert.',
      ] },
      { h: 'Waarom een gel prettig is onder make-up', p: [
        'Een gel laat geen vette film achter. Je huid voelt gehydrateerd maar niet glad. Daardoor hecht foundation beter dan op een rijke olie.',
      ] },
    ],
    fit: {
      yes: ['Je wilt een frisse basis onder foundation of tinted SPF', 'Je hebt een normale tot gemengde huid'],
      no: ['Je ogen tranen van geurstoffen: het Jelly Serum bevat parfum', 'Je wilt make-up en verzorging in één: neem dan een getinte SPF'],
    },
    faq: [
      { q: 'Hoe lang wacht ik voor ik make-up opbreng?', a: 'Ongeveer een minuut na elke laag. Na je SPF iets langer, zodat die goed kan zetten.' },
      { q: 'Waarom rolt mijn foundation?', a: 'Meestal door te veel product of te weinig wachttijd. Gebruik minder serum en druk het aan.' },
      { q: 'Kan ik hyaluronzuur over make-up gebruiken?', a: 'Dat is niet de bedoeling. Een hydraterende mist werkt dan beter dan een serum.' },
    ],
    image: '/jelly/campagne.webp',
  },
  {
    slug: 'mannen',
    keyword: 'serum voor mannen',
    title: 'Hyaluronzuur serum',
    accent: 'voor mannen',
    metaTitle: 'Hyaluronzuur serum voor mannen: simpel, licht, na het scheren?',
    description: 'Een serum voor mannen hoeft niet ingewikkeld te zijn. Wat hyaluronzuur doet, hoe je het gebruikt na het scheren en waarom een gel prettig is.',
    answer: 'De mannenhuid heeft dezelfde basis nodig: reinigen, hydrateren, beschermen. Een lichte gel met hyaluronzuur is een makkelijke eerste stap. Breng hem niet direct na het scheren aan als er alcohol in zit.',
    sections: [
      { h: 'Drie stappen, niet meer', p: [
        'Gezicht wassen, een paar druppels gel, crème met SPF. Dat is de hele routine. Een gel trekt snel in en voelt niet vet, ook in een baard.',
      ] },
      { h: 'Na het scheren', p: [
        'Een vers geschoren huid is gevoeliger. Producten met alcohol of parfum kunnen dan prikken. Het Jelly Serum bevat allebei. Wacht daarom na het scheren een kwartier, of gebruik het op dagen dat je niet scheert.',
      ] },
      { h: 'Met een baard', p: [
        'Verdeel de gel ook onder de baardharen. De huid daar droogt vaak uit en jeukt. Een lichte textuur maakt je baard niet plakkerig.',
      ] },
    ],
    fit: {
      yes: ['Je wilt een simpele, lichte stap zonder vet gevoel', 'Je hebt een baard en een huid die strak trekt'],
      no: ['Je scheert dagelijks en je huid prikt snel', 'Je wilt geurvrij: het Jelly Serum heeft een zachte geur'],
    },
    faq: [
      { q: 'Hebben mannen een ander serum nodig?', a: 'Nee. De basis is hetzelfde. Kies vooral een textuur die je prettig vindt, zodat je het ook echt gebruikt.' },
      { q: 'Kan ik het als aftershave gebruiken?', a: 'Liever niet direct na het scheren als er alcohol in zit. Wacht even of gebruik een parfumvrije aftershave-balsem.' },
      { q: 'Hoeveel heb ik nodig?', a: 'Een dunne laag voor je hele gezicht, met een baard iets meer.' },
    ],
    image: '/jelly/flacon-en-doos.webp',
  },
  {
    slug: 'serum-of-creme',
    keyword: 'serum of crème verschil',
    title: 'Serum of crème:',
    accent: 'wat is het verschil?',
    metaTitle: 'Serum of crème: wat is het verschil en heb je allebei nodig?',
    description: 'Een serum is licht en geconcentreerd, een crème sluit af. Lees wat het verschil is, in welke volgorde je ze gebruikt en wanneer je er één kunt overslaan.',
    answer: 'Een serum is een lichte, waterige of gelachtige laag met een paar gerichte ingrediënten. Een crème bevat meer vetten en sluit je huid af. Je gebruikt ze samen: eerst het serum, dan de crème.',
    sections: [
      { h: 'Wat een serum doet', p: [
        'Een serum heeft een dunne textuur en dringt makkelijk in de bovenste huidlaag. Je kiest het voor één doel: vocht vasthouden, een egalere huid, een actief ingrediënt zoals retinol.',
      ] },
      { h: 'Wat een crème doet', p: [
        'Een crème bevat oliën en vetten. Die vormen een laagje dat verdamping remt. Daarom komt de crème altijd na het serum. Andersom zou de crème het serum tegenhouden.',
      ] },
      { h: 'Kun je er één overslaan?', p: [
        'Een crème overslaan raden we af, zeker met hyaluronzuur. Een serum overslaan kan prima als je huid tevreden is met alleen een crème. Een serum is een extra, geen verplichting.',
      ] },
    ],
    fit: {
      yes: ['Je hebt al een crème die je fijn vindt en wilt er een lichte vochtlaag onder', 'Je huid voelt aan het eind van de dag strak'],
      no: ['Je wilt maar één product gebruiken: kies dan een goede crème', 'Je vermijdt parfum'],
    },
    faq: [
      { q: 'Moet een serum voor of na de crème?', a: 'Voor de crème. Altijd van dun naar dik.' },
      { q: 'Kan ik een serum zonder crème gebruiken?', a: 'Bij hyaluronzuur liever niet. Een crème zorgt dat het vocht in je huid blijft.' },
      { q: 'Hoeveel serums kan ik combineren?', a: 'Twee is voor de meeste mensen genoeg. Meer lagen geven meer kans op pilling en irritatie.' },
    ],
    image: '/jelly/achterzijde.webp',
  },
  {
    slug: 'wat-doet-hyaluronzuur',
    keyword: 'wat doet hyaluronzuur',
    title: 'Wat doet',
    accent: 'hyaluronzuur?',
    metaTitle: 'Wat doet hyaluronzuur voor je huid? Werking in gewone taal',
    description: 'Hyaluronzuur bindt water in de bovenste huidlaag. Wat dat betekent voor je huid, wat het niet doet en hoe je het etiket leest.',
    answer: 'Hyaluronzuur is een stof die water vasthoudt. Je huid maakt het zelf aan. In een serum helpt het de bovenste huidlaag vocht vast te houden, waardoor je huid soepeler voelt en minder trekt.',
    sections: [
      { h: 'Hoe het werkt', p: [
        'Hyaluronzuur is een lange suikerketen die water aan zich bindt. In je huid zit het tussen de cellen en zorgt het voor stevigheid en vocht.',
        'Smeer je het op, dan blijft het grotendeels in de bovenste laag. Daar houdt het water vast. Dat merk je direct: je huid voelt zachter en minder strak.',
      ] },
      { h: 'Wat het niet doet', p: [
        'Hyaluronzuur in een serum vult geen rimpels op zoals een injectie bij de cosmetisch arts. Het effect zit in de oppervlakte: een gehydrateerde huid ziet er gladder uit, zolang je het blijft gebruiken.',
        'Het vervangt ook geen crème. Zonder afsluitende laag verdampt een deel van het vocht.',
      ] },
      { h: 'Op het etiket', p: [
        'Zoek naar Sodium Hyaluronate (de meest gebruikte vorm), Hydrolyzed Hyaluronic Acid (kleinere stukjes) of Sodium Hyaluronate Crosspolymer. Het Jelly Serum bevat de eerste twee.',
        'Hyaluronzuur staat meestal laag op de lijst. Dat is normaal: het werkt al in kleine hoeveelheden. Glycerine en Sodium PCA staan vaak hoger en doen een groot deel van het vochtwerk.',
      ] },
    ],
    fit: {
      yes: ['Je zoekt een eenvoudige hydraterende stap', 'Je houdt van een gel met meerdere vochtbinders'],
      no: ['Je verwacht een opvullend effect zoals bij een injectie', 'Je vermijdt parfum'],
    },
    faq: [
      { q: 'Is hyaluronzuur hetzelfde als hyaluron?', a: 'Ja. Hyaluron is een verkorte naam. Op het etiket zie je meestal Sodium Hyaluronate.' },
      { q: 'Hoe snel merk je effect?', a: 'Direct na het aanbrengen voelt je huid zachter. Dat effect houdt aan zolang je het blijft gebruiken met een crème erover.' },
      { q: 'Is hyaluronzuur veilig?', a: 'Hyaluronzuur zelf wordt door de meeste huidtypes goed verdragen. Let wel op de andere ingrediënten in het product, zoals parfum.' },
    ],
    image: '/jelly/textuur.webp',
  },
  {
    slug: 'skincare-volgorde',
    keyword: 'skincare volgorde',
    title: 'Skincare volgorde:',
    accent: 'ochtend en avond',
    metaTitle: 'Skincare volgorde: welke stap eerst? Ochtend- en avondroutine',
    description: 'In welke volgorde gebruik je reiniger, serum, crème en SPF? Een simpele regel, een ochtend- en avondschema en wat je kunt overslaan.',
    answer: 'Van dun naar dik. Reinigen, dan waterige producten zoals serum, dan crème. In de ochtend eindig je met zonbescherming. ’s Avonds komt een actief serum zoals retinol na het reinigen en vóór je crème.',
    sections: [
      { h: 'Ochtend', p: [
        '1. Reiniger of alleen water. 2. Serum, bijvoorbeeld vitamine C of een hydraterende gel. 3. Crème. 4. SPF 30 of hoger.',
        'Gebruik je twee serums? Eerst het actieve, dan het hydraterende.',
      ] },
      { h: 'Avond', p: [
        '1. Make-up en SPF verwijderen. 2. Reinigen. 3. Actief serum zoals retinol of een exfoliant (niet elke avond). 4. Hydraterend serum. 5. Crème.',
      ] },
      { h: 'Wat je kunt overslaan', p: [
        'Toner, essence en een aparte oogcrème zijn optioneel. Een routine met drie stappen die je echt volhoudt, werkt beter dan zeven stappen die je na een week laat liggen.',
        'Niet overslaan: reinigen, een crème en overdag SPF.',
      ] },
    ],
    fit: {
      yes: ['Je wilt een hydraterende stap tussen reiniger en crème', 'Je zoekt iets wat ochtend en avond past'],
      no: ['Je zoekt een reiniger of SPF: het Jelly Serum is een serum', 'Je vermijdt parfum'],
    },
    faq: [
      { q: 'Komt serum voor of na de crème?', a: 'Voor de crème. Altijd van dun naar dik.' },
      { q: 'Komt SPF voor of na de crème?', a: 'Na de crème, als laatste stap van je ochtendroutine.' },
      { q: 'Hoe lang wacht ik tussen stappen?', a: 'Een halve tot een hele minuut is genoeg. Bij retinol wachten sommige mensen langer.' },
    ],
    image: '/jelly/ritueel.webp',
  },
  {
    slug: 'vochtarme-huid',
    keyword: 'vochtarme huid',
    title: 'Een vochtarme huid:',
    accent: 'herkennen en verzorgen',
    metaTitle: 'Vochtarme huid herkennen en verzorgen (ook als je huid glimt)',
    description: 'Strak na het douchen maar toch glimmen? Dan is je huid misschien vochtarm. Zo herken je het en zo verzorg je het met vochtbinders en een crème.',
    answer: 'Een vochtarme huid heeft te weinig water, niet per se te weinig vet. Je herkent het aan een strak gevoel, fijne lijntjes die verdwijnen na het smeren en een huid die toch kan glimmen. Vochtbinders zoals hyaluronzuur en glycerine helpen, met een lichte crème erover.',
    sections: [
      { h: 'Zo herken je het', p: [
        'Je huid trekt na het wassen, maar je T-zone glimt halverwege de dag. Foundation zakt in fijne lijntjes. In de winter of na een vlucht is het erger.',
        'Een vochtarme huid is een toestand, geen huidtype. Ook een vette huid kan vochtarm zijn.',
      ] },
      { h: 'Wat helpt', p: [
        'Een milde reiniger die niet uitdroogt. Een serum met vochtbinders op een licht vochtige huid. Een crème die past bij je huidtype: licht als je snel glimt, rijker als je huid ook droog is.',
        'Drink je weinig, dan helpt water drinken je hele lijf, maar je huid merkt het minder dan je zou hopen. Verzorging van buitenaf doet meer.',
      ] },
      { h: 'Wat het erger maakt', p: [
        'Heet douchen, schuimende reinigers, te vaak scrubben en verwarmde, droge lucht. Een luchtbevochtiger in de slaapkamer kan in de winter echt verschil maken.',
      ] },
    ],
    fit: {
      yes: ['Je huid trekt maar glimt ook', 'Je wilt een lichte gel in plaats van een rijke olie'],
      no: ['Je huid reageert op geurstoffen', 'Je zoekt alleen een rijke crème voor een zeer droge huid'],
    },
    faq: [
      { q: 'Wat is het verschil tussen droog en vochtarm?', a: 'Een droge huid maakt weinig talg aan. Een vochtarme huid heeft te weinig water. Je kunt allebei tegelijk hebben.' },
      { q: 'Kan een vette huid vochtarm zijn?', a: 'Ja. Juist dan is een lichte gel met vochtbinders prettig, omdat die geen extra vet toevoegt.' },
      { q: 'Helpt meer water drinken?', a: 'Een beetje, maar verzorging met vochtbinders en een crème heeft meer direct effect op je huid.' },
    ],
    image: '/jelly/textuur.webp',
  },
  {
    slug: 'winter',
    keyword: 'huidverzorging winter',
    title: 'Huidverzorging',
    accent: 'in de winter',
    metaTitle: 'Huidverzorging in de winter: zo pas je je routine aan',
    description: 'Kou buiten, droge verwarming binnen. Zo pas je je routine aan in de winter: mildere reiniger, een vochtlaag en een rijkere crème.',
    answer: 'In de winter verliest je huid sneller vocht door koude buitenlucht en droge verwarming. Pas drie dingen aan: reinig milder, voeg een hydraterend serum toe en kies een rijkere crème. SPF blijft nodig.',
    sections: [
      { h: 'Drie aanpassingen', p: [
        'Reiniger: kies een milde, niet-schuimende variant, zeker ’s ochtends. Serum: een vochtlaag met hyaluronzuur of glycerine op een licht vochtige huid. Crème: een stap rijker dan in de zomer.',
      ] },
      { h: 'Binnen en buiten', p: [
        'Centrale verwarming droogt de lucht uit. Een luchtbevochtiger of een bak water op de verwarming helpt. Buiten beschermt een sjaal je wangen tegen wind.',
        'Ga je skiën of ben je lang buiten in de sneeuw? Dan is SPF extra belangrijk: sneeuw weerkaatst zonlicht.',
      ] },
      { h: 'Minder is vaak beter', p: [
        'Scrubs en zuren kunnen een winterhuid extra prikkelen. Gebruik ze minder vaak. Merk je schilfers, laat exfoliëren dan een week weg en focus op vocht en een goede crème.',
      ] },
    ],
    fit: {
      yes: ['Je huid trekt in de winter en je verdraagt geur goed', 'Je wilt een vochtlaag onder een rijkere wintercrème'],
      no: ['Je huid is in de winter rood en prikkelbaar: kies dan parfumvrij', 'Je zoekt alleen een crème'],
    },
    faq: [
      { q: 'Moet ik in de winter een andere crème gebruiken?', a: 'Vaak wel een iets rijkere. Je serum kun je meestal blijven gebruiken.' },
      { q: 'Heb ik in de winter SPF nodig?', a: 'Ja. Ook in de winter is er UV-straling, zeker bij sneeuw.' },
      { q: 'Helpt hyaluronzuur in droge lucht?', a: 'Ja, als je er een crème over gebruikt. Zonder crème kan het vocht in droge lucht weer verdampen.' },
    ],
    image: '/jelly/campagne.webp',
  },
  {
    slug: 'vette-huid',
    keyword: 'serum vette huid',
    title: 'Hyaluronzuur bij',
    accent: 'een vette huid',
    metaTitle: 'Hyaluronzuur serum voor een vette huid: hydrateren zonder te glimmen',
    description: 'Een vette huid heeft ook vocht nodig. Waarom een lichte gel met hyaluronzuur goed past bij een glimmende huid en hoe je hem combineert.',
    answer: 'Ja, een vette huid kan hyaluronzuur goed gebruiken. Vet en vocht zijn twee verschillende dingen. Een lichte gel geeft vocht zonder extra vet, waardoor je huid minder hoeft te compenseren.',
    sections: [
      { h: 'Waarom een vette huid vocht nodig heeft', p: [
        'Wie snel glimt, gaat vaak strenger reinigen en slaat de crème over. Een huid die uitdroogt kan daarop reageren met strakheid en irritatie. Een lichte vochtlaag houdt het in balans.',
      ] },
      { h: 'Zo gebruik je het', p: [
        'Reinig met een milde gel. Breng een dunne laag serum aan. Kies daarna een lichte gel-crème of een vloeibare crème. In de ochtend een SPF met matte afwerking.',
        'Heb je last van onzuiverheden? Een serum met niacinamide of salicylzuur kun je ervoor gebruiken.',
      ] },
      { h: 'Gel of serum', p: [
        'Een gel voelt fris en laat geen film achter. Voor een vette huid is dat vaak prettiger dan een rijke serumolie.',
      ] },
    ],
    fit: {
      yes: ['Je glimt snel maar je huid trekt na het wassen', 'Je wilt een lichte, frisse textuur'],
      no: ['Je zoekt een serum tegen puistjes: het Jelly Serum bevat geen salicylzuur of niacinamide', 'Je vermijdt parfum'],
    },
    faq: [
      { q: 'Maakt hyaluronzuur een vette huid vetter?', a: 'Nee. Hyaluronzuur bindt water, geen vet. Kies er wel een lichte crème bij.' },
      { q: 'Kan ik de crème overslaan bij een vette huid?', a: 'Liever niet. Kies een lichte gel-crème zodat het vocht in je huid blijft.' },
      { q: 'Veroorzaakt hyaluronzuur puistjes?', a: 'Hyaluronzuur zelf staat daar niet om bekend. Reageer je toch, kijk dan naar de andere ingrediënten in het product.' },
    ],
    image: '/jelly/flacon-en-doos.webp',
  },
  {
    slug: 'gel-serum',
    keyword: 'gel serum',
    title: 'Wat is',
    accent: 'een gel serum?',
    metaTitle: 'Gel serum: wat is het en wanneer kies je een gel boven een serum?',
    description: 'Een gel serum is een serum met een stevigere, geleiachtige textuur. Waar die textuur vandaan komt, voor wie het prettig is en hoe je het gebruikt.',
    answer: 'Een gel serum is een serum met een geleiachtige textuur. Die komt van verdikkers zoals algin of cellulosegom. Het voelt frisser en steviger dan een waterig serum en verdeelt makkelijk over je hele gezicht.',
    sections: [
      { h: 'Waar de jelly-textuur vandaan komt', p: [
        'In het Jelly Serum zorgen algin (uit zeewier) en cellulosegom voor de geleiachtige textuur. Ze maken het serum niet vet, alleen dikker. Daardoor druppelt het niet van je vingers.',
      ] },
      { h: 'Voor wie een gel prettig is', p: [
        'Voor wie van een fris gevoel houdt, snel glimt, of een serum zoekt dat onder make-up niet zwaar voelt. Een gel is ook makkelijk te doseren: één pipet is genoeg voor je hele gezicht.',
      ] },
      { h: 'Gel, serum of gel-crème', p: [
        'Een waterig serum is dunner en trekt sneller in. Een gel serum zit ertussenin. Een gel-crème is eigenlijk een lichte dagcrème. Gel serum en gel-crème kun je dus prima combineren.',
      ] },
    ],
    fit: {
      yes: ['Je houdt van een frisse, geleiachtige textuur', 'Je wilt een serum dat je makkelijk doseert'],
      no: ['Je zoekt een olie of rijke textuur', 'Je vermijdt parfum'],
    },
    faq: [
      { q: 'Is een gel serum beter dan een gewoon serum?', a: 'Niet beter, wel anders. Kies de textuur die je prettig vindt, zodat je het elke dag gebruikt.' },
      { q: 'Gebruik ik een gel serum voor of na mijn crème?', a: 'Voor je crème, na het reinigen.' },
      { q: 'Waarom heet het Jelly Serum zo?', a: 'Door de geleiachtige textuur van algin en cellulosegom.' },
    ],
    image: '/jelly/textuur.webp',
  },
]

export type Competitor = {
  slug: string
  brand: string
  product: string
  type: string
  fragrance: string
  strengths: string[]
  pickThem: string[]
  pickUs: string[]
  note: string
}

/** Facts below come from brand pages and public INCI databases (December 2026). Formulas change: always say "check het etiket". */
export const competitors: Competitor[] = [
  {
    slug: 'the-ordinary', brand: 'The Ordinary', product: 'Hyaluronic Acid 2% + B5',
    type: 'Waterig serum met meerdere vormen hyaluronzuur en panthenol (B5). Sinds 2024 ook met ceramiden.',
    fragrance: 'Parfumvrij volgens het merk',
    strengths: ['Lage prijs per ml', 'Parfumvrij', 'Meerdere vormen hyaluronzuur'],
    pickThem: ['je zo goedkoop mogelijk wilt hydrateren', 'je geurstoffen vermijdt'],
    pickUs: ['je een stevigere gel wilt in plaats van een dun serum', 'je juist een serum met een zachte geur zoekt'],
    note: 'Het serum is in 2024 vernieuwd. Op de verpakking staat of je de oude of nieuwe formule hebt.',
  },
  {
    slug: 'cerave', brand: 'CeraVe', product: 'Hydrating Hyaluronic Acid Serum',
    type: 'Serum met hyaluronzuur, vitamine B5 en ceramiden.',
    fragrance: 'Parfumvrij volgens het merk',
    strengths: ['Ceramiden voor de huidbarrière', 'Parfumvrij', 'Breed verkrijgbaar bij drogisten'],
    pickThem: ['je een gevoelige of eczeemgevoelige huid hebt', 'je ceramiden in je serum wilt'],
    pickUs: ['je een lichtere, frissere gel zoekt', 'je al een crème met ceramiden gebruikt en geen dubbele lagen wilt'],
    note: 'CeraVe richt zich op de huidbarrière. Gebruik je al een CeraVe-crème, dan zit je met ceramiden al goed.',
  },
  {
    slug: 'la-roche-posay', brand: 'La Roche-Posay', product: 'Hyalu B5 Serum',
    type: 'Serum met hyaluronzuur, vitamine B5 en madecassoside.',
    fragrance: 'Parfumvrij volgens het merk',
    strengths: ['Dermatologisch merk', 'Parfumvrij', 'Kalmerende madecassoside'],
    pickThem: ['je huid snel rood of geprikkeld is', 'je het liefst bij de apotheek of drogist koopt'],
    pickUs: ['je een gel wilt die minder rijk voelt', 'je geurstoffen goed verdraagt'],
    note: 'La Roche-Posay is een apotheekmerk met een uitgebreide lijn. Vergelijk prijzen per ml, flaconformaten verschillen.',
  },
  {
    slug: 'vichy', brand: 'Vichy', product: 'Minéral 89 Booster',
    type: 'Gelachtige booster met vulkanisch water en hyaluronzuur.',
    fragrance: 'Wordt als parfumvrij verkocht',
    strengths: ['Bekend product met een lichte gel', 'Parfumvrij', 'Grote flaconformaten'],
    pickThem: ['je een groot formaat wilt', 'je geurstoffen vermijdt'],
    pickUs: ['je naast hyaluronzuur ook glycerine, Sodium PCA en fermentlysaat wilt', 'je liever bij een klein merk koopt dat je mail zelf beantwoordt'],
    note: 'Minéral 89 en het Jelly Serum zijn qua gebruik vergelijkbaar: allebei een lichte gel vóór je crème.',
  },
  {
    slug: 'neutrogena', brand: 'Neutrogena', product: 'Hydro Boost Water Gel',
    type: 'Gel-crème met hyaluronzuur. Dit is een dagcrème, geen serum.',
    fragrance: 'Klassieke versie met parfum, er is ook een parfumvrije variant',
    strengths: ['Betaalbaar', 'Combineert hydratatie en crème in één', 'Overal verkrijgbaar'],
    pickThem: ['je maar één product wilt gebruiken', 'je een vette huid hebt en geen extra laag wilt'],
    pickUs: ['je een serum ónder je crème wilt', 'je huid aan het eind van de dag trekt, ondanks je gel-crème'],
    note: 'Hydro Boost en het Jelly Serum zijn geen alternatieven maar buren: de gel-crème kan prima óver het serum.',
  },
  {
    slug: 'paulas-choice', brand: "Paula's Choice", product: 'Hyaluronic Acid Booster',
    type: 'Lichte booster met hyaluronzuur, bedoeld om los te gebruiken of door je crème te mengen.',
    fragrance: 'Parfumvrij volgens het merk',
    strengths: ['Flexibel: los of door je crème', 'Parfumvrij', 'Uitgebreide ingrediëntuitleg op de site'],
    pickThem: ['je je bestaande crème wilt opwaarderen', 'je geurstoffen vermijdt'],
    pickUs: ['je een aparte serumstap met een gelgevoel wilt', 'je een prijs inclusief bezorging zoekt, zonder minimumbedrag'],
    note: 'Een booster gebruik je vaak in kleine hoeveelheden. Reken de prijs per toepassing uit, niet alleen per ml.',
  },
  {
    slug: 'indeed-labs', brand: 'Indeed Labs', product: 'Hydraluron Moisture Serum',
    type: 'Serum met verschillende vormen hyaluronzuur.',
    fragrance: 'Controleer het etiket van je verpakking',
    strengths: ['Specialist in hyaluronzuur', 'Lichte textuur', 'Verkrijgbaar bij drogisten'],
    pickThem: ['je een merk wilt dat volledig om hyaluronzuur draait', 'je graag bij de drogist koopt'],
    pickUs: ['je een formule wilt met meerdere vochtbinders naast hyaluronzuur', 'je de helft pas na levering wilt betalen'],
    note: 'Indeed Labs past formules regelmatig aan. Lees de ingrediëntenlijst op het doosje.',
  },
]

export const competitorBySlug = (slug: string) => competitors.find(c => c.slug === slug)
export const guideBySlug = (slug: string) => guides.find(g => g.slug === slug)
