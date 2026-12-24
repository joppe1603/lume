/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

// Only retired articles reported in Search Console. Unknown slugs must still return 404.
const retiredArticles = {
  '/journal/acne-littekens-verminderen': [
    'kunnen-acne-littekens-verdwijnen-rustige-huidvriendelijke-kijk',
    'rustige-huidvriendelijke-aanpak-verzorging-acne-littekens',
    'restacne-rustige-huidvriendelijke-aanpak-gevoelige-huid',
  ],
  '/journal/bakuchiol-vs-retinol': [
    'bakuchiol-vs-retinol-gevoelige-huid',
  ],
  '/journal/bakuchiol-zwangerschap': [
    'bakuchiol-zwangerschap-rustige-huidverzorging',
  ],
  '/journal/bakuchiol-zwangerschap#vraag-zwangerschap-niacinamide': [
    'niacinamide-zwanger-veilige-huidvriendelijke-aanpak',
  ],
  '/journal/bakuchiol-zwangerschap#vraag-zwangerschap-retinol': [
    'retinol-zwangerschap-rustige-huidvriendelijke-benadering',
  ],
  '/journal/huidbarriere-herstellen': [
    'hoe-herken-je-een-verstoorde-huidbarriere-en-wat-kun-je-doen',
    'huidbarriere-bescherming-en-herstel',
    'beschadigde-huidbarriere-rustige-gids-gevoelige-huid',
    'gevoelige-huid-beschermen-externe-stress',
    'gevoelige-huid-herstellen-zonder-irritatie',
    'herkennen-en-zacht-herstellen-verzwakte-huidbarriere',
    'herkennen-schade-huidbarriere-effectieve-zorg',
    'hoe-herken-je-een-beschadigde-huidbarriere-en-wat-kun-je-eraan-doen',
    'hoe-herstel-je-de-huidbarriere-voor-een-gezonde-stralende-huid',
    'hoe-huidbarriere-versterken-bijdraagt-aan-een-stralende-huid',
    'hoe-je-een-beschadigde-huidbarriere-voorzichtig-herstelt',
    'hoe-je-een-gevoelige-huid-beschermt-tegen-omgevingsstress',
    'huidbarriere-anti-aging-serum-combinatie-rustig-huidvriendelijk',
    'huidbarriere-herstellen-ervaringen-en-tips',
    'impact-omgevingsfactoren-huidbarriere-beschermen',
    'rol-huidbarriere-natuurlijke-glow',
    'rustig-huidbarriere-herstel-gevoelige-huid',
    'rustige-huidvriendelijke-creme-voor-ondersteuning-huidbarriere',
    'verborgen-oorzaken-verstoorde-huidbarriere-herstellen',
    'waarom-verstoorde-huidbarriere-vaak-over-het-hoofd-wordt-gezien-en-zacht-herstellen',
  ],
  '/journal/huidverzorging-routine-ochtend-avond': [
    'huidverzorgingsroutine-opbouwen-rustig-huidvriendelijk',
    'rustige-huidvriendelijke-aanpak-ochtend-huidverzorgingsroutine',
  ],
  '/journal/hyaluronzuur-serum-gids': [
    'hyaluronic-hydrating-serum-rustige-luxe-hydratatie-gevoelige-huid',
    'hyaluronic-acid-serum-rustige-hydratatie-gevoelige-huid',
    'hyaluronic-moisturizing-serum-rustige-huidvriendelijke-hydratatie',
    'hyaluronic-serum-rustige-huidvriendelijke-hydratatie',
    'hyaluronik-asit-serum-rustige-huidvriendelijke-hydratatie-gevoelige-huid',
    'hyaluronzuur-rustige-huidvriendelijke-introductie',
    'hyaluronzuur-serum-gevoelige-huid-hydratatie',
    'hyaluronzuur-serums-rustige-huidvriendelijke-hydratatie',
    'hydraluron-serum-rustige-luxe-hydratatie-gevoelige-huid',
    'puur-hyaluronzuur-serum-minimal-luxury-gevoelige-huid',
  ],
  '/journal/niacinamide-serum-gids': [
    'niacinamide-serum-rustige-huidvriendelijke-aanpak',
    'wat-doet-niacinamide-rustige-huidvriendelijke-uitleg',
    'wat-is-niacinamide-rustige-huidvriendelijke-introductie',
  ],
  '/journal/retinol-beginners-gids': [
    'retinol-voor-beginners-huidvriendelijk-introductie',
  ],
  '/journal/skincare-routine-volgorde': [
    'rustige-huidvriendelijke-volgorde-skincare-avondroutine',
    'eerst-serum-of-dagcreme-rustige-huidvriendelijke-volgorde',
    'huidverzorging-opbouwen-stap-voor-stap-rustig-huidvriendelijk',
    'skincare-routine-stappen-rustig-huidvriendelijk',
  ],
  '/journal/vitamine-c-serum-gids': [
    'vitamine-c-serum-ochtend-of-avond',
    'wat-doet-vitamine-c-serum-rustige-huidvriendelijke-uitleg',
  ],
  '/journal/waarom-minder-beter-werkt': [
    'rustige-huidverzorgingsroutine-gevoelige-huid',
    'waarom-werkt-skincare-niet-rustige-huidvriendelijke-uitleg',
  ],
  '/journal/wat-is-bakuchiol': [
    'bakuchiol-naturel-rustige-huidvriendelijke-aanpak',
    'bakuchiol-wat-is-dat',
  ],
  '/shop/gezicht/serums': [
    'serum-reset-huidvriendelijke-aanpak',
  ],
}

const nextConfig = {
  experimental: {
    // Limit simultaneous availability checks against our small WooCommerce host
    // while Next pre-renders the guides, feed and storefront.
    cpus: 2,
    // The dynamic share cards read these assets from the server filesystem.
    outputFileTracingIncludes: {
      '/collectie/kaart/**': ['./lib/og/instrument-serif.ttf', './public/ontwerpen/*.webp'],
      '/**/opengraph-image': ['./lib/og/instrument-serif.ttf', './public/editorial-texture.jpg'],
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.leonardo.ai',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Old product and comparison links land on the canonical host in one hop.
      { source: '/products/reset-serum', destination: 'https://mauyi.nl/shop/gezicht/serums', permanent: true },
      { source: '/vs', destination: 'https://mauyi.nl/alternatives', permanent: true },
      ...['the-ordinary','cerave','la-roche-posay','neutrogena','vichy','paulas-choice','indeed-labs'].map(brand =>
        ({ source: '/vs/' + brand, destination: 'https://mauyi.nl/alternatives/' + brand, permanent: true })
      ),
      // Keep public pages on one host. /launch drops all legacy parameters itself. Payment, API and admin requests must
      // retain their original host, body and first-party session cookies.
      {
        source: '/:page((?!launch$|api(?:/|$)|kassa(?:/|$)|admin(?:/|$)|_next(?:/|$)|\\.well-known(?:/|$)).*)',
        has: [{ type: 'host', value: 'www\\.mauyi\\.nl' }],
        destination: 'https://mauyi.nl/:page',
        permanent: true,
      },
      {
        source: '/',
        has: [
          { type: 'query', key: 'utm_source', value: 'ig' },
          { type: 'query', key: 'utm_medium', value: 'social' },
          { type: 'query', key: 'utm_content', value: 'link_in_bio' },
        ],
        destination: '/products/retinol-alternatief-serum?via=instagram-gezicht',
        permanent: false,
      },
      {
        source: '/bidens',
        destination: '/products/retinol-alternatief-serum?via=instagram-etiket',
        permanent: false,
      },
      ...Object.entries({
        'hoe-te-gebruiken': 'retinol-beginners-gids',
        'voor-beginners': 'retinol-beginners-gids',
        'bijwerkingen': 'retinol-bijwerkingen-gevoelige-huid',
        'voor-gevoelige-huid': 'retinol-bijwerkingen-gevoelige-huid',
        'voor-acne-littekens': 'acne-littekens-verminderen',
        'voor-pigmentatie': 'pigmentvlekken-verminderen-serum',
        'voor-hyperpigmentatie': 'pigmentvlekken-verminderen-serum',
        'voor-grote-porieen': 'porieen-verkleinen-tips',
        'voor-droge-huid': 'droge-huid-routine-verzorging',
        'voor-rimpels': 'bakuchiol-vs-retinol',
        'voor-ongelijke-huidtextuur': 'porieen-verkleinen-tips',
        'voor-30-plus': 'skincare-routine-volgorde',
        'voor-40-plus': 'collageen-stimuleren-huid',
        'voor-50-plus': 'droge-huid-routine-verzorging',
        'voor-combinatiehuid': 'niacinamide-serum-gids',
        'voor-vette-huid': 'porieen-verkleinen-tips',
        'voor-mannen': 'huidverzorging-routine-ochtend-avond',
        'voor-dofheid': 'vitamine-c-serum-gids',
        'voor-zonschade': 'zonnebescherming-skincare-routine',
      }).map(([topic, slug]) => ({
        source: `/products/reset-serum/${topic}`, destination: `/journal/${slug}`, permanent: true,
      })),
      { source: '/packaging-mockup.html', destination: '/waarom-mauyi', permanent: true },
      // Retire cached links to the old packaging too. Keep neutral editorial imagery at the destination.
      ...[
        'reset-serum.jpg', 'reset-serum-2.jpg', 'reset-serum-3.jpg', 'reset-serum-4.jpg',
        'reset-serum-new.jpg', 'reset-serum-mockup.svg', 'editorial-serum-linen.jpg',
        'journal-retinol-gids.jpg', 'journal-spf-routine.jpg', 'mauyi-vs-the-ordinary.jpg',
        'the-glow-ritual.jpg', 'the-glow-ritual-2.jpg', 'journal-featured.jpg', 'editorial-verpakking.jpg',
      ].map((asset) => ({ source: '/' + asset, destination: '/editorial-texture.jpg', permanent: true })),
      { source: '/instagram-ingredienten.html', destination: '/ingredients', permanent: true },
      ...['cards', 'concerns', 'myths', 'story', 'timeline'].map((topic) => ({
        source: '/instagram-' + topic + '.html', destination: '/journal', permanent: true,
      })),
      {
        source: '/journal/niacinamide-bijwerkingen-gevoelige-huid-rustig-gebruik',
        destination: '/journal/niacinamide-gevoelige-huid', permanent: true,
      },
      ...Object.entries(retiredArticles).flatMap(([destination, slugs]) =>
        slugs.map(slug => ({ source: '/journal/' + slug, destination, permanent: true })),
      ),
      { source: '/winkel', destination: '/shop', permanent: true },
      { source:'/jelly/bestellen',destination:'/products/jelly-serum#verkrijgbaar',permanent:true },
      ...Object.entries({retinol:'retinol-beginners-gids',bakuchiol:'wat-is-bakuchiol',niacinamide:'niacinamide-serum-gids'}).map(([ingredient,slug])=>({
        source:'/ingredients/'+ingredient,destination:'/journal/'+slug,permanent:true,
      })),
      // Overlapping hyaluronic guides fold into the Journal articles that already hold the rankings.
      ...Object.entries({
        '/hyaluronzuur-serum/wat-doet-hyaluronzuur': '/journal/hyaluronzuur-serum-gids',
        '/hyaluronzuur-serum/skincare-volgorde': '/journal/skincare-routine-volgorde',
        '/hyaluronzuur-serum/droge-huid': '/journal/droge-huid-routine-verzorging',
        '/journal/rustige-huidvriendelijke-volgorde-skincare-ochtendroutine': '/journal/skincare-routine-volgorde',
        '/journal/hyaluronzuur-serum-hoge-concentratie-gevoelige-huid': '/hyaluronzuur-serum',
        '/journal/hyaluronzuur-vette-huid-rustige-hydratatie': '/hyaluronzuur-serum/vette-huid',
      }).map(([source, destination]) => ({ source, destination, permanent: true })),
      {
        source: '/why-lume',
        destination: '/waarom-mauyi',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      ...['/instagram-:name.html', '/packaging-mockup.html'].map(source => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}

module.exports = nextConfig
