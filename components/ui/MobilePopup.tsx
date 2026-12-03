'use client'

import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ENTER_TRANSITION } from '@/components/providers/PageTransition'
import PrimaryAction from '@/components/ui/PrimaryAction'

const POPUP_OFFSET_Y = 16
const POPUP_EXIT_TRANSITION = { duration: 0.25, ease: 'easeIn' }

/**
 * Figma: Web Components / mobile-popup. Recommends desktop for case studies.
 *
 * Mounted by CaseStudyPageShell, so it appears on every case study open and
 * is dismissed per page (opening another case study shows it again).
 * Mobile only: hidden from the md breakpoint up via `md:hidden`, so the
 * breakpoint stays defined in one place (Tailwind). Below md the window is
 * the scroll container, so the scroll listener only ever fires where the
 * popup is visible.
 *
 * Enters with the page (shared ENTER_TRANSITION); closes on "Got it!" or on
 * the user's first scroll.
 */
export default function MobilePopup() {
  const [open, setOpen] = useState(true)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    if (!open) return
    // The shell resets scroll to the top in a layout effect, before this
    // passive effect runs — so the position read here is already the reset
    // one, and that reset's own scroll event (dispatched a frame later)
    // doesn't move it. Only a real user scroll does.
    const startY = window.scrollY
    const handleScroll = () => {
      if (window.scrollY !== startY) setOpen(false)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          initial={{ opacity: 0, y: POPUP_OFFSET_Y }}
          animate={{ opacity: 1, y: 0, transition: ENTER_TRANSITION }}
          exit={{ opacity: 0, y: POPUP_OFFSET_Y, transition: POPUP_EXIT_TRANSITION }}
          className="fixed bottom-8 left-2 right-2 z-50 flex flex-col gap-4 bg-pure-black p-2 shadow-comment md:hidden"
        >
          <div className="flex flex-col gap-2 font-sans text-off-white">
            <p id={titleId} className="font-bold text-body1">
              This one deserves a bigger screen.
            </p>
            <p id={descriptionId} className="font-normal text-body3">
              Detailed screens and interactive flows are easier to explore on desktop.
            </p>
          </div>
          <PrimaryAction onClick={() => setOpen(false)} className="w-full">
            Got it!
          </PrimaryAction>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
