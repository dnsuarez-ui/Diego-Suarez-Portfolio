'use client'

import Image from 'next/image'
import { useCallback, useId, useState } from 'react'
import Tabs, { tabId, tabPanelId } from '@/components/ui/Tabs'
import CssVariablesCode, { type CssVariableGroup } from '@/components/ui/CssVariablesCode'

export interface BrandScreen {
  /** Stable across brands — the same slot shows the same screen in every brand. */
  id: string
  src: string
  alt: string
  width: number
  height: number
}

export interface Brand {
  id: string
  label: string
  css: CssVariableGroup[]
  /** One per slot, in the same order for every brand. */
  screens: BrandScreen[]
  /** Draw a border-light outline around this brand's screens (wireframes). */
  bordered?: boolean
}

interface BrandSwitcherProps {
  brands: Brand[]
  /** Accessible name for the tab list. */
  label: string
}

/**
 * White-label showcase: Tabs → CssVariablesCode → a grid of screens
 * (two columns from md, one below), 16px apart.
 *
 * Switching brand: the screens drop to a pulsing border-light skeleton while
 * the changed CSS values type in; when typing completes the skeleton fades
 * out over the new brand's screens. Every brand's screens are mounted (stacked,
 * only the active one visible) so they're loaded before anyone switches — the
 * skeleton never waits on the network.
 */
export default function BrandSwitcher({ brands, label }: BrandSwitcherProps) {
  const idPrefix = useId()
  const [activeId, setActiveId] = useState(brands[0].id)
  const [typing, setTyping] = useState(false)
  const active = brands.find((brand) => brand.id === activeId) ?? brands[0]

  const handleChange = (id: string) => {
    if (id === activeId) return
    setTyping(true)
    setActiveId(id)
  }

  const handleTypingComplete = useCallback(() => setTyping(false), [])

  return (
    <div className="flex flex-col gap-4">
      <Tabs
        items={brands.map(({ id, label: tabLabel }) => ({ id, label: tabLabel }))}
        activeId={active.id}
        onChange={handleChange}
        label={label}
        idPrefix={idPrefix}
      />

      <div
        role="tabpanel"
        id={tabPanelId(idPrefix)}
        aria-labelledby={tabId(idPrefix, active.id)}
        className="flex flex-col gap-4"
      >
        <CssVariablesCode groups={active.css} onTypingComplete={handleTypingComplete} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {active.screens.map((slot, slotIndex) => (
            <div
              key={slot.id}
              data-cursor="photo"
              className="relative"
              style={{ aspectRatio: `${slot.width} / ${slot.height}` }}
            >
              {brands.map((brand) => {
                const screen = brand.screens[slotIndex]
                const visible = brand.id === active.id
                return (
                  <Image
                    key={brand.id}
                    src={screen.src}
                    alt={visible ? screen.alt : ''}
                    aria-hidden={!visible}
                    width={screen.width}
                    height={screen.height}
                    // Two columns inside the 8/12 right column from md; full width below.
                    sizes="(min-width: 768px) 34vw, 100vw"
                    className={`absolute inset-0 h-full w-full object-cover ${
                      brand.bordered ? 'border border-border-light' : ''
                    } ${visible ? 'opacity-100' : 'opacity-0'}`}
                  />
                )
              })}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-border-light transition-opacity duration-200 ease-out ${
                  typing ? 'animate-pulse opacity-100' : 'pointer-events-none opacity-0'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
