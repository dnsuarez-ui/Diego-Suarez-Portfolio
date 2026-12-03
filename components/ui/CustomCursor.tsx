'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

type CursorState = 'default' | 'photo' | 'interactive' | 'explore'
type DotState = Exclude<CursorState, 'explore'>

// interactive (a, button, [role="button"]): filled accent-orange dot, no border
// photo (hero photo — non-clickable): ring, transparent fill
// default: ring, transparent fill — base state
// explore (CaseImage that opens the EmbedModal): the dot is replaced by an
// "Explore" box that grows from the dot's center
const SIZE_CLASSES: Record<DotState, string> = {
  default: 'w-2 h-2',
  interactive: 'w-3 h-3',
  photo: 'w-3 h-3',
}
const STYLE_CLASSES: Record<DotState, string> = {
  default: 'bg-transparent border border-off-white',
  interactive: 'bg-accent-orange border-0',
  photo: 'bg-transparent border border-off-white',
}
// Blend mode lives on the outer wrapper: it is the element composited
// against the page, so a blend on a child would only mix inside the wrapper.
const BLEND_CLASSES: Record<CursorState, string> = {
  default: 'mix-blend-difference',
  interactive: 'mix-blend-normal',
  photo: 'mix-blend-normal',
  explore: 'mix-blend-normal',
}
const CLICK_SIZE_CLASSES = 'w-1.5 h-1.5'
const EXPLORE_CLICK_SCALE_CLASS = 'scale-90'

const CLICK_DURATION = 80

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<CursorState>('default')
  const [clicking, setClicking] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const [visible, setVisible] = useState(true)

  useLayoutEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches)
  }, [])

  useEffect(() => {
    if (isTouch) return

    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
      const el = e.target as HTMLElement
      if (el.closest('[data-cursor="explore"]')) {
        setState('explore')
      } else if (el.closest('[data-cursor="photo"]')) {
        setState('photo')
      } else if (el.closest('a, button, [role="button"], [data-clickable="true"]')) {
        setState('interactive')
      } else {
        setState('default')
      }
    }

    const onDown = () => {
      setClicking(true)
      window.setTimeout(() => setClicking(false), CLICK_DURATION)
    }

    const onWindowMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false)
    }
    const onWindowMouseOver = () => setVisible(true)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseout', onWindowMouseOut)
    window.addEventListener('mouseover', onWindowMouseOver)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseout', onWindowMouseOut)
      window.removeEventListener('mouseover', onWindowMouseOver)
    }
  }, [isTouch])

  if (isTouch) return null

  const isExplore = state === 'explore'
  const dotState: DotState = isExplore ? 'default' : state

  // The wrapper's translate puts its top-left corner on the pointer; each
  // child centers itself on that point with -translate-x/y-1/2.
  return (
    <div
      ref={cursorRef}
      id="custom-cursor"
      className={[
        'fixed top-0 left-0 z-[9999] pointer-events-none',
        BLEND_CLASSES[state],
        visible ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
      style={{ transform: 'translate(-100px, -100px)' }}
    >
      <div
        className={[
          'absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full',
          'transition-[width,height,background-color,border-width,border-color,opacity] duration-hover ease-[ease]',
          clicking && !isExplore ? CLICK_SIZE_CLASSES : SIZE_CLASSES[dotState],
          STYLE_CLASSES[dotState],
          isExplore ? 'opacity-0' : 'opacity-100',
        ].join(' ')}
      />
      <div
        className={[
          'absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 origin-center whitespace-nowrap',
          'bg-accent-orange px-4 py-3 font-sans font-normal text-body3 text-pure-black',
          'transition-[transform,opacity] duration-hover ease-[ease]',
          isExplore
            ? `opacity-100 ${clicking ? EXPLORE_CLICK_SCALE_CLASS : 'scale-100'}`
            : 'opacity-0 scale-0',
        ].join(' ')}
      >
        Explore
      </div>
    </div>
  )
}
