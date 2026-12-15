'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
  JELLY_URL,
  jellyOffer,
  pairedWith,
  selectionPath,
  PRODUCTS,
  readSelection,
  type JellyPack,
  type JellyExtras,
} from '@/lib/jelly'
import { InterestForm } from '@/components/jelly/Forms'
import { Close } from './icons'

const OpenPanel = createContext<((source: string) => void) | null>(null)

export function LaunchButton({
  source,
  className = 'action',
  children,
}: {
  source: string
  className?: string
  children: ReactNode
}) {
  const open = useContext(OpenPanel)
  return (
    <a
      href={JELLY_URL + '?via=' + source + '#verkrijgbaar'}
      className={className}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (!open || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        event.currentTarget.focus({ preventScroll: true })
        open(source)
      }}
    >
      {children}
    </a>
  )
}

export function LaunchPanel({ children }: { children: ReactNode }) {
  const [source, setSource] = useState('')
  const [pack, setPack] = useState<JellyPack | undefined>()
  const [extras, setExtras] = useState<JellyExtras>('none')
  const { contents, image, volume, total } = jellyOffer(pack || 'single', extras)
  const panel = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    panel.current?.close()
  }, [pathname])

  useEffect(() => {
    if (source) panel.current?.showModal()
  }, [source])

  return (
    <OpenPanel.Provider
      value={(via) => {
        const query = new URLSearchParams(location.search)
        const current = readSelection(query.get('set'), query.get('extra'))
        const companion =
          pathname === PRODUCTS.milk.path ? 'milk' : pathname === PRODUCTS.cream.path ? 'cream' : null
        setPack(pathname === JELLY_URL || companion ? current.pack : via === 'routine' ? 'single' : undefined)
        setExtras(
          pathname === JELLY_URL
            ? current.extras
            : companion
              ? pairedWith(companion, current.extras)
              : via === 'routine'
                ? 'both'
                : 'none',
        )
        setSource(via)
      }}
    >
      {children}
      <dialog
        ref={panel}
        className="shop-sheet launch-panel"
        aria-labelledby="launch-title"
        onClose={() => setSource('')}
        onClick={(event) => {
          if (event.target === event.currentTarget) panel.current?.close()
        }}
      >
        {source && (
          <div className="sheet-content">
            <div className="sheet-head">
              <span>MAUYI</span>
              <button
                type="button"
                className="icon-control"
                aria-label="Sluiten"
                onClick={() => panel.current?.close()}
              >
                <Close />
              </button>
            </div>
            <div className="launch-product">
              <Image src={image} width={104} height={104} alt="" sizes="110px" loading="eager" />
              <div>
                <h2 id="launch-title">Jelly Serum</h2>
                <p>
                  {extras === 'none' ? volume : contents} &nbsp; / &nbsp; €{total}
                </p>
                <small>Inclusief bezorging in Nederland</small>
              </div>
            </div>
            <h3>Op de hoogte blijven</h3>
            <InterestForm id="launch-email" source={source} pack={pack} extras={extras} />
            {!pathname.startsWith(JELLY_URL) && (
              <Link
                className="text-link"
                href={selectionPath(pack || 'single', extras, source)}
                onClick={() => panel.current?.close()}
              >
                {extras === 'none' ? 'Bekijk het serum' : 'Bekijk de set'}
              </Link>
            )}
          </div>
        )}
      </dialog>
    </OpenPanel.Provider>
  )
}
