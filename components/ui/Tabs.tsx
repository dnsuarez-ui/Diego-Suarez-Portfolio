'use client'

import { useRef, type KeyboardEvent } from 'react'

export interface TabItem {
  id: string
  label: string
}

interface TabsProps {
  items: TabItem[]
  activeId: string
  onChange: (id: string) => void
  /** Accessible name for the tab list. */
  label: string
  /** Builds the DOM ids that link each tab to the panel it controls. */
  idPrefix: string
}

export function tabId(idPrefix: string, id: string): string {
  return `${idPrefix}-tab-${id}`
}

export function tabPanelId(idPrefix: string): string {
  return `${idPrefix}-panel`
}

/**
 * Figma: tabs. Each tab is a fixed 100×40 box, caption uppercase.
 * - Default: regular, pure-black, no underline.
 * - Hover: a pure-black underline grows from the left (duration-hover).
 * - Selected: semibold, accent-orange text and underline.
 *
 * Keyboard follows the WAI-ARIA tabs pattern: ←/→ move between tabs, Home/End
 * jump to the ends, and moving selects. If the row is wider than its
 * container (mobile) it scrolls horizontally on its own — the page never does.
 */
export default function Tabs({ items, activeId, onChange, label, idPrefix }: TabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (index: number) => {
    const item = items[index]
    onChange(item.id)
    const tab = tabRefs.current[index]
    tab?.focus()
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1
    const target =
      e.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : e.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (target === null) return
    e.preventDefault()
    select(target)
  }

  return (
    <div className="scrollbar-none overflow-x-auto">
      {/* w-max + mx-auto: centered when it fits, scrolls from the first tab when it doesn't. */}
      <div role="tablist" aria-label={label} className="mx-auto flex w-max gap-4">
        {items.map((item, index) => {
          const selected = item.id === activeId
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={tabId(idPrefix, item.id)}
              aria-selected={selected}
              aria-controls={tabPanelId(idPrefix)}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`group relative flex h-10 w-[100px] shrink-0 items-center justify-center font-sans text-caption uppercase transition-colors duration-hover ${
                selected ? 'font-semibold text-accent-orange' : 'font-normal text-pure-black'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-0.5 ${
                  selected
                    ? 'w-full bg-accent-orange'
                    : 'w-0 bg-pure-black group-hover:w-full group-hover:transition-[width] group-hover:duration-hover group-hover:ease-out'
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
