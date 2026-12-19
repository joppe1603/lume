'use client'

import { useEffect, useRef, useState } from 'react'
import { Scene } from './Pack'

// This decorative sprite sits below the product method. Reserve its space with
// CSS, but keep the file off the network while the main label photo is loading.
export function AdvicePhoto({ index }: { index: number }) {
  const frame = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const target = frame.current
    if (!target || !('IntersectionObserver' in window)) {
      setNear(true)
      return
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: '360px 0px' })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={frame} className="mc-scene-frame" aria-hidden="true">
      {near && <Scene index={index} />}
      <noscript><Scene index={index} /></noscript>
    </div>
  )
}
