/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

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
      // Keep public pages on one host. Payment, API and admin requests must
      // retain their original host, body and first-party session cookies.
      {
        source: '/:page((?!api(?:/|$)|kassa(?:/|$)|admin(?:/|$)|_next(?:/|$)|\\.well-known(?:/|$)).*)',
        has: [{ type: 'host', value: 'www\\.mauyi\\.nl' }],
        destination: 'https://mauyi.nl/:page',
        permanent: true,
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
      { source: '/products/reset-serum', destination: '/shop/gezicht/serums', permanent: true },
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
      { source: '/winkel', destination: '/shop', permanent: true },
      { source:'/jelly/bestellen',destination:'/products/jelly-serum#verkrijgbaar',permanent:true },
      // Brand comparisons live on /alternatives/[brand]; the older /vs/ URLs point there.
      ...['the-ordinary','cerave','la-roche-posay','neutrogena','vichy','paulas-choice','indeed-labs'].map(brand=>
        ({source:'/vs/'+brand,destination:'/alternatives/'+brand,permanent:true})
      ),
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
