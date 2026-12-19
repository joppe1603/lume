import { shopLinks, previews, bySlug, installed, collectionPreview } from '@/lib/collectie'
import { getAllPosts } from '@/lib/journal'
import { jellySalesOpen } from '@/lib/jelly-service'
import { directorySections } from '@/lib/site-directory'
import { hasOffer } from '@/lib/collectie/store'
import { productSearchPage } from '@/lib/page-search'
import Navigation from './mauyi/Navigation'

export default async function Navbar() {
  const pages = directorySections.flatMap((group) =>
    group.pages.map(({ label, path }) => {
      const product = path.startsWith('/products/') ? bySlug.get(path.slice('/products/'.length)) : undefined
      if (!product || !installed[product.slug]) return { label, path }
      const page = productSearchPage(product, collectionPreview)
      return { ...page, label, photo: installed[product.slug].image }
    }),
  )
  const articles = getAllPosts().map(({ title, slug }) => ({ label: title, path: '/journal/' + slug }))

  return (
    <Navigation
      departments={shopLinks}
      sales={await jellySalesOpen()}
      pages={[
        ...pages,
        { photo: 'duo', label: 'Jelly Serum voor twee · €70', path: '/products/jelly-serum?set=duo' },
        { photo: 'trio', label: 'Jelly Serum voor drie · €99', path: '/products/jelly-serum?set=trio' },
        {
          photo: 'routine-set',
          label: 'De complete routine · €99',
          path: '/products/jelly-serum?extra=both',
        },
        { label: 'MAUYI Journal', path: '/journal' },
        ...previews
          .filter((p) => p.options.some((o) => !o.incomplete))
          .map((p) => ({ ...productSearchPage(p), label: hasOffer(p) ? p.name : p.name + ' · Productgids' })),
        ...articles,
      ]}
    />
  )
}
