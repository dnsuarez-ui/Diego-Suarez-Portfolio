'use client'

import { useEffect, useState } from 'react'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

/**
 * True when the primary input is a mouse or trackpad (desktop), false on
 * touch devices. Capability-based, not width-based: a narrow desktop window
 * still counts as desktop. Starts false so server and first client render
 * agree, then resolves on mount and follows live changes.
 */
export function useFinePointer(): boolean {
  const [isFinePointer, setIsFinePointer] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER_QUERY)
    const update = () => setIsFinePointer(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return isFinePointer
}
