'use client'

import { useEffect } from 'react'

/**
 * Attribute set on <html> while the native system cursor must replace the
 * custom cursor (e.g. over a cross-origin iframe, which never forwards mouse
 * events to this page). globals.css keys off this exact attribute name to
 * restore `cursor` and hide #custom-cursor — keep both in sync.
 */
const SYSTEM_CURSOR_ATTRIBUTE = 'data-system-cursor'

export function useSystemCursor(active: boolean): void {
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    root.setAttribute(SYSTEM_CURSOR_ATTRIBUTE, '')
    return () => root.removeAttribute(SYSTEM_CURSOR_ATTRIBUTE)
  }, [active])
}
