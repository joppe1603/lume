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
      {
        source: '/products/reset-serum/:topic+',
        destination: '/products/reset-serum',
        permanent: true,
      },
      ...['the-ordinary','cerave','la-roche-posay','neutrogena','vichy','paulas-choice','indeed-labs'].flatMap(brand=>
        ['alternatives','vs'].map(group=>({source:'/'+group+'/'+brand,destination:'/alternatives',permanent:true}))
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
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}

module.exports = nextConfig
