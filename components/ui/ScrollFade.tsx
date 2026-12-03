'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

interface ScrollFadeProps {
  children: ReactNode
  /** Layout only (gap, flex) — never color, type or spacing between blocks. */
  className?: string
}

/**
 * A block that scrolls on its own only when its parent gives it less height
 * than its content needs (it must sit in a flex column with `min-h-0` up the
 * chain). Where the text is cut it fades out instead of ending hard: at the
 * bottom while there's more below, at the top once scrolled. When everything
 * fits there's no scroll and no fade. Scrollbar hidden — the fade is the cue.
 *
 * State comes from observing the real sizes (ResizeObserver + scroll), never
 * from timers.
 */
export default function ScrollFade({ children, className = '' }: ScrollFadeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [fadeTop, setFadeTop] = useState(false)
  const [fadeBottom, setFadeBottom] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const update = () => {
      const maxScroll = el.scrollHeight - el.clientHeight
      setFadeTop(el.scrollTop > 0)
      // 1px tolerance: scrollTop is fractional on high-DPI screens.
      setFadeBottom(maxScroll - el.scrollTop > 1)
    }

    update()
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(el)
    for (const child of Array.from(el.children)) resizeObserver.observe(child)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      resizeObserver.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <div
      ref={ref}
      data-fade-top={fadeTop || undefined}
      data-fade-bottom={fadeBottom || undefined}
      className={`scroll-fade min-h-0 overflow-y-auto ${className}`}
    >
      {children}
    </div>
  )
}
