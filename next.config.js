/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig = {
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
        'voor-zonschade': 'zonnebescherming-skincare-routine',
      }).map(([topic, slug]) => ({
        source: `/products/reset-serum/${topic}`, destination: `/journal/${slug}`, permanent: true,
      })),
      ...['voor-rimpels', 'voor-ongelijke-huidtextuur', 'voor-30-plus', 'voor-40-plus', 'voor-50-plus',
        'voor-combinatiehuid', 'voor-vette-huid', 'voor-mannen', 'voor-dofheid'].map(topic => ({
        source: `/products/reset-serum/${topic}`, destination: '/products/reset-serum', permanent: true,
      })),
      {
        source: '/journal/niacinamide-bijwerkingen-gevoelige-huid-rustig-gebruik',
        destination: '/journal/niacinamide-gevoelige-huid', permanent: true,
      },
      ...['/shop', '/winkel', '/jelly/bestellen'].map(path => ({
        source: path, destination: '/products/jelly-serum' + (path === '/shop' ? '' : '#verkrijgbaar'), permanent: true,
      })),
      // Brand comparisons live on /alternatives/[brand]; the older /vs/ URLs point there.
      ...['the-ordinary','cerave','la-roche-posay','neutrogena','vichy','paulas-choice','indeed-labs'].map(brand=>
        ({source:'/vs/'+brand,destination:'/alternatives/'+brand,permanent:true})
      ),
      ...Object.entries({retinol:'retinol-beginners-gids',bakuchiol:'wat-is-bakuchiol',niacinamide:'niacinamide-serum-gids'}).map(([ingredient,slug])=>({
        source:'/ingredients/'+ingredient,destination:'/journal/'+slug,permanent:true,
      })),
      { source:'/launch',destination:'/products/jelly-serum#verkrijgbaar',permanent:true },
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
