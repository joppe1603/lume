'use client'

import Link from 'next/link'
import { searchPages, searchTerms, type SearchPage } from '@/lib/page-search'
import './catalog-nav.css'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { JELLY_URL } from '@/lib/jelly'
import Breadcrumbs from '../Breadcrumbs'
import { Bag, Close, Menu, Search } from './icons'

const productLinks = [
  [JELLY_URL, 'Jelly Serum'],
  ['/ingredients', 'Ingrediënten'],
  ['/routine', 'Routine'],
]
const extrasLinks = [
  ['/products/reinigingsmelk', 'Reinigingsmelk'],
  ['/products/dagcreme', 'Dagcrème'],
]
const brandLinks = [
  ['/serumtest', 'Serumtest'],
  ['/journal', 'Journal'],
  ['/waarom-mauyi', 'Over MAUYI'],
]
const serviceLinks = [
  [JELLY_URL + '?set=duo&via=menu', 'Jelly Serum voor twee'],
  [JELLY_URL + '?set=trio&via=menu', 'Jelly Serum voor drie'],
  [JELLY_URL + '?extra=both&via=menu', 'De complete routine'],
  ['/faq', 'Veelgestelde vragen'],
  ['/community', 'Contact'],
  ['/retourbeleid', 'Verzending en retour'],
]
function ProductThumb({ photo }: { photo: number | string }) {
  if (typeof photo === 'string')
    return (
      <img
        alt=""
        className="cn-thumb"
        src={'/jelly/' + photo + '.webp'}
        loading="lazy"
        width={54}
        height={54}
      />
    )
  const i = photo % 16
  return (
    <span
      aria-hidden="true"
      className={'cn-thumb cn-studio' + (photo >= 16 ? ' cn-b' : '')}
      style={{ backgroundPosition: ((i % 4) * 100) / 3 + '% ' + (Math.floor(i / 4) * 100) / 3 + '%' }}
    />
  )
}
function CategoryThumb({ index }: { index: number }) {
  if (index === 6) return <ProductThumb photo={9} />
  return (
    <span
      aria-hidden="true"
      className="cn-thumb cn-mood"
      style={{ backgroundPosition: (index % 3) * 50 + '% ' + (index >= 3 ? 100 : 0) + '%' }}
    />
  )
}

export default function Navigation({
  sales,
  pages,
  departments = [],
}: {
  sales: boolean
  pages: SearchPage[]
  departments?: string[][]
}) {
  const path = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLDialogElement>(null)
  const shop = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const words = searchTerms(query)
  const catalog = departments.length > 1
  const matches = searchPages(pages, words)
  const suggestions = catalog
    ? [
        ['/shop', 'Alle producten'],
        ['/keuzehulp', 'Help me kiezen'],
        ...departments,
        [JELLY_URL, 'Jelly Serum'],
        ['/routine/ochtend', 'Stel je ochtendset samen'],
      ]
    : [['/shop', 'De collectie'], ...productLinks, ...extrasLinks, ...brandLinks.slice(0, 2), ...serviceLinks]

  function links(items: string[][]) {
    return items.map(([href, label]) => (
      <Link
        key={href}
        href={href}
        prefetch={false}
        onClick={() => menu.current?.close()}
        aria-current={path === href ? 'page' : undefined}
      >
        {label}
      </Link>
    ))
  }

  return (
    <>
      <a className="ma-skip" href="#ma-inhoud">
        Naar de inhoud
      </a>
      <div className="store-note">
        {sales ? (
          <Link href="/retourbeleid#bezorging">Gratis bezorging in Nederland</Link>
        ) : (
          <Link href="/shop">Collectie bekijken · Bestellen kan nog niet</Link>
        )}
      </div>
      <header className="masthead">
        <div className="masthead-inner">
          <button
            type="button"
            className="icon-control mobile-trigger"
            aria-label="Menu openen"
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true })
              menu.current?.showModal()
            }}
          >
            <Menu size={24} />
          </button>
          <nav className="main-links" aria-label="Verzorging">
            <button
              type="button"
              className="shop-trigger"
              aria-haspopup="dialog"
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true })
                shop.current?.showModal()
              }}
            >
              Shop
            </button>
            {links(catalog ? departments.slice(0, 3) : productLinks)}
          </nav>
          <Link href="/" className="wordmark" aria-label="MAUYI, home">
            <img src="/icon.svg" width="31" height="31" alt="" />
            MAUYI
          </Link>
          <div className="site-tools">
            <nav className="main-links" aria-label="Ontdekken">
              {links(catalog ? [...departments.slice(3, 5), ['/keuzehulp', 'Keuzehulp']] : brandLinks)}
            </nav>
            <button
              type="button"
              className="icon-control"
              aria-label="Zoeken"
              aria-haspopup="dialog"
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true })
                search.current?.showModal()
                search.current?.querySelector('input')?.focus()
              }}
            >
              <Search />
            </button>
            {sales && (
              <a className="icon-control" aria-label="Winkelmand" href="/kassa/winkelmand">
                <Bag />
              </a>
            )}
          </div>
        </div>
      </header>
      <dialog
        ref={shop}
        className={'shop-sheet menu-sheet shop-collection' + (catalog ? ' cn-menu' : '')}
        aria-labelledby="shop-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) shop.current?.close()
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <span id="shop-heading">De collectie</span>
            <button
              type="button"
              className="icon-control"
              aria-label="Collectie sluiten"
              onClick={() => shop.current?.close()}
            >
              <Close />
            </button>
          </div>
          <nav aria-label="Alle categorieën" className="ma-collection-menu">
            {[['/shop', 'Alle producten'], ...departments].map(([href, name], i) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                onClick={() => shop.current?.close()}
                aria-current={path === href ? 'page' : undefined}
              >
                {catalog && i > 0 && <CategoryThumb index={i - 1} />}
                {name}
              </Link>
            ))}
          </nav>
          {catalog && (
            <Link
              className="cn-build"
              href="/routine/ochtend#ochtendset"
              onClick={() => shop.current?.close()}
            >
              <ProductThumb photo="routine-set" />
              <span>
                Stel je ochtendset samen<small>Jelly Serum, reinigingsmelk en dagcrème</small>
              </span>
            </Link>
          )}
          {catalog && (
            <Link href="/keuzehulp" className="cn-find" onClick={() => shop.current?.close()}>
              Start de keuzehulp
            </Link>
          )}
          <nav aria-label="Producten en sets">
            {[
              [JELLY_URL, 'Jelly Serum', '30 ml · €52', 'flacon-en-doos'],
              ['/products/reinigingsmelk', 'Reinigingsmelk', '190 ml · €26 bij je serum', 'reinigingsmelk'],
              ['/products/dagcreme', 'Dagcrème', '50 ml · €36 bij je serum', 'dagcreme-pomp'],
              ...(catalog
                ? []
                : [
                    [
                      JELLY_URL + '?extra=both&via=menu',
                      'De complete routine',
                      'Alle drie · €110',
                      'routine-set',
                    ],
                  ]),
              [JELLY_URL + '?set=duo&via=menu', 'Jelly Serum voor twee', '2 × 30 ml · €94', 'duo'],
              [JELLY_URL + '?set=trio&via=menu', 'Jelly Serum voor drie', '3 × 30 ml · €132', 'trio'],
            ].map(([href, name, price, image]) => (
              <Link
                className="shop-collection-link"
                key={href}
                href={href}
                onClick={() => shop.current?.close()}
              >
                <Image src={'/jelly/' + image + '.webp'} width={86} height={95} alt="" sizes="86px" />
                <span>
                  {name}
                  <small>{price}</small>
                </span>
              </Link>
            ))}
          </nav>
          {catalog ? (
            <nav className="menu-secondary" aria-label="Meer over MAUYI">
              {[...productLinks.slice(1), brandLinks[0], brandLinks[2]].map(([href, label]) => (
                <Link key={href} href={href} onClick={() => shop.current?.close()}>
                  {label}
                </Link>
              ))}
            </nav>
          ) : (
            <Link className="text-link" href="/#jouw-routine" onClick={() => shop.current?.close()}>
              Welke producten passen bij mijn routine?
            </Link>
          )}
        </div>
      </dialog>
      <dialog
        ref={menu}
        className={'shop-sheet menu-sheet' + (catalog ? ' cn-menu' : '')}
        aria-label="Menu"
        onClick={(event) => {
          if (event.target === event.currentTarget) menu.current?.close()
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <span>Menu</span>
            <button
              className="icon-control"
              type="button"
              aria-label="Menu sluiten"
              onClick={() => menu.current?.close()}
            >
              <Close />
            </button>
          </div>
          {catalog && (
            <nav aria-label="Mobiele navigatie" className="ma-collection-menu">
              <Link href="/shop" prefetch={false} onClick={() => menu.current?.close()}>
                Alle producten
              </Link>
              {departments.map(([href, label], i) => (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  onClick={() => menu.current?.close()}
                  aria-current={path === href ? 'page' : undefined}
                >
                  <CategoryThumb index={i} />
                  {label}
                </Link>
              ))}
            </nav>
          )}
          {catalog && (
            <Link
              className="cn-build"
              href="/routine/ochtend#ochtendset"
              onClick={() => menu.current?.close()}
            >
              <ProductThumb photo="routine-set" />
              <span>
                Stel je ochtendset samen<small>Met Jelly Serum vanaf €52</small>
              </span>
            </Link>
          )}
          <nav className="menu-main" aria-label={catalog ? 'Ontdek MAUYI' : 'Mobiele navigatie'}>
            {links([
              ...(catalog ? [['/keuzehulp', 'Keuzehulp']] : [['/shop', 'De collectie'], ...departments]),
              ...productLinks,
              ...brandLinks,
            ])}
          </nav>
          <nav className="menu-secondary" aria-label="Klantenservice">
            {links(serviceLinks)}
          </nav>
          <Link href={JELLY_URL + '?via=menu'} onClick={() => menu.current?.close()} className="menu-product">
            <Image
              src="/jelly/in-de-hand.webp"
              width={94}
              height={94}
              sizes="110px"
              loading="eager"
              fetchPriority="low"
              alt=""
            />
            <span>
              Jelly Serum <small>Bekijk de flacon van 30 ml</small>
            </span>
          </Link>
        </div>
      </dialog>
      <dialog
        ref={search}
        className={'shop-sheet site-search' + (catalog ? ' cn-search' : '')}
        aria-labelledby="search-title"
        onClose={() => setQuery('')}
        onClick={(event) => {
          if (event.target === event.currentTarget) search.current?.close()
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <label htmlFor="search-site" id="search-title">
              Zoeken op MAUYI
            </label>
            <button
              className="icon-control"
              aria-label="Zoeken sluiten"
              onClick={() => search.current?.close()}
            >
              <Close />
            </button>
          </div>
          <div className="search-field" data-private>
            <Search />
            <input
              type="search"
              value={query}
              id="search-site"
              autoComplete="off"
              placeholder={catalog ? 'Product, tint of ingrediënt' : 'Zoek een product of onderwerp'}
              maxLength={70}
              enterKeyHint="go"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing) return
                if (event.key === 'Escape') {
                  event.preventDefault()
                  search.current?.close()
                }
                if (event.key === 'Enter' && matches.length) {
                  event.preventDefault()
                  search.current?.querySelector<HTMLAnchorElement>('.search-results a')?.click()
                }
              }}
            />
          </div>
          <p role="status">
            {words.length
              ? matches.length === 0
                ? 'Geen resultaten'
                : matches.length === 1
                  ? '1 resultaat'
                  : matches.length + ' resultaten'
              : 'Snel naar'}
          </p>
          <nav aria-label="Zoekresultaten" className="search-results">
            {matches.length
              ? matches.map(({ label, path, photo, variant }) => {
                  const [name, detail] = label.split(' · ')
                  const hint = path.startsWith('/routine/')
                    ? 'Keuzehulp'
                    : path.startsWith('/shop/')
                      ? 'Collectie'
                      : path.startsWith('/journal/')
                        ? 'Journal'
                        : ''
                  return (
                    <Link key={path} href={path} prefetch={false} onClick={() => search.current?.close()}>
                      {catalog && photo !== undefined && <ProductThumb photo={photo} />}
                      {catalog ? (
                        <span>
                          {name}
                          {(variant || detail || hint) && (
                            <small>{[variant, detail || hint].filter(Boolean).join(' · ')}</small>
                          )}
                        </span>
                      ) : (
                        label
                      )}
                    </Link>
                  )
                })
              : suggestions.map(([href, label], i) => (
                  <Link key={href} href={href} prefetch={false} onClick={() => search.current?.close()}>
                    {catalog && i > 0 && i <= departments.length && <CategoryThumb index={i - 1} />}
                    {label}
                  </Link>
                ))}
          </nav>
          {words.length > 0 && !matches.length && (
            <p>
              <Link className="text-link" href="/community" onClick={() => search.current?.close()}>
                Stel ons je vraag
              </Link>
            </p>
          )}
          <Link className="text-link" href="/sitemap" onClick={() => search.current?.close()}>
            Alle pagina’s
          </Link>
        </div>
      </dialog>
      <Breadcrumbs path={path} />
      <span id="ma-inhoud" tabIndex={-1} />
    </>
  )
}
