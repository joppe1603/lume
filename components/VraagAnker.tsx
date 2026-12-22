'use client'

import { useEffect } from 'react'

// Keep the native disclosure controls usable even when a visitor comes in on a deep link.
export default function VraagAnker({ article }: { article: string }) {
  useEffect(() => {
    function reveal() {
      const hash = window.location.hash
      if (!hash.startsWith('#vraag-')) return
      const item = document.getElementById(hash.slice(1))
      if (!(item instanceof HTMLDetailsElement) || !item.closest('.reading-faq, .sx-faq, #productvragen, #productkeuze, .ma-help-topics')) return
      item.open = true
      item.scrollIntoView({ block: 'start', behavior: 'instant' })
      item.querySelector('summary')?.focus({ preventScroll: true })
    }
    const reopen = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const anchor = event.target.closest('a')
      if (anchor && anchor.hash && anchor.href === window.location.href) reveal()
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    document.addEventListener('click', reopen)
    return () => {
      window.removeEventListener('hashchange', reveal)
      document.removeEventListener('click', reopen)
    }
  }, [article])
  return null
}
