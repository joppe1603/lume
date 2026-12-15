import { shopLinks, previews, productUrl, installed } from '@/lib/collectie'
import { getAllPosts } from '@/lib/journal'
import { jellySalesOpen } from '@/lib/jelly-service'
import { directorySections } from '@/lib/site-directory'
import Navigation from './mauyi/Navigation'

export default async function Navbar() {
  const pages = directorySections.flatMap((group) =>
    group.pages.map(({ label, path }) => {
      const product = path.startsWith('/products/') ? installed[path.slice('/products/'.length)] : undefined
      return product ? { label, path, photo: product.image } : { label, path }
    }),
  )
  const articles = getAllPosts().map(({ title, slug }) => ({ label: title, path: '/journal/' + slug }))

  return (
    <Navigation
      departments={shopLinks}
      sales={await jellySalesOpen()}
      pages={[
        ...pages,
        { photo: 'duo', label: 'Jelly Serum voor twee · €94', path: '/products/jelly-serum?set=duo' },
        { photo: 'trio', label: 'Jelly Serum voor drie · €132', path: '/products/jelly-serum?set=trio' },
        {
          photo: 'routine-set',
          label: 'De complete routine · €110',
          path: '/products/jelly-serum?extra=both',
        },
        { label: 'MAUYI Journal', path: '/journal' },
        ...previews.flatMap((p) => {
          const options = p.options.filter((o) => !o.incomplete)
          if (!options.length) return []
          return [
            {
              path: productUrl(p),
              label: p.name + ' · Concept',
              photo: p.photo,
              keywords: [
                p.section,
                options.length === 1 ? options[0].label : '',
                ...Array.from(new Set(options.flatMap((v) => v.ingredients))),
              ].join(' '),
              ...(options.length > 1 ? { options: options.map(({ label, id }) => ({ label, id })) } : {}),
            },
          ]
        }),
        ...articles,
      ]}
    />
  )
}
