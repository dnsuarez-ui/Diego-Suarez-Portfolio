'use client'

import { useEffect, useLayoutEffect, useState, type MouseEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import CaseStudyLayout from '@/components/layouts/CaseStudyLayout'
import {
  useExitFade,
  usePageTransition,
  EXIT_TRANSITION,
  ENTER_TRANSITION,
  CASE_STUDY_EXIT_TRANSITION,
} from '@/components/providers/PageTransition'
import EmbedModal from '@/components/ui/EmbedModal'
import Icon from '@/components/ui/Icon'
import ContactLinks from '@/components/ui/ContactLinks'
import { TagList } from '@/components/ui/Tag'
import ScrollFade from '@/components/ui/ScrollFade'
import MobilePopup from '@/components/ui/MobilePopup'
import { useProtectedCaseStudyGuard } from '@/lib/useProtectedCaseStudyGuard'
import type { FigmaEmbed } from '@/lib/figmaEmbed'

export interface CaseStudyPageShellProps {
  title: string
  industry: string
  year: string
  roles: string[]
  overviewParagraphs: ReactNode[]
  tools: string
  /** Whether this case study requires a valid protectedWorkAccess grant to view. */
  isProtected: boolean
  children: (openEmbed: (embed: FigmaEmbed) => void) => ReactNode
}

export default function CaseStudyPageShell({
  title,
  industry,
  year,
  roles,
  overviewParagraphs,
  tools,
  isProtected,
  children,
}: CaseStudyPageShellProps) {
  const [entered, setEntered] = useState(false)
  const [embed, setEmbed] = useState<FigmaEmbed | null>(null)
  const isExiting = useExitFade()
  const { navigate, exitVariant } = usePageTransition()
  const allowed = useProtectedCaseStudyGuard(isProtected)

  useLayoutEffect(() => {
    // { scroll: false } on router.push means the incoming page inherits the
    // previous page's scroll position — reset it here so every case study
    // (current and future, via this shared shell) always opens at the top.
    // Must be the *actual content's* commit, not just this component's first
    // mount: protected case studies render null until `allowed` flips true,
    // so this depends on `allowed` rather than running once with `[]`.
    // behavior must be 'instant', not 'auto' — 'auto' defers to the CSS
    // `scroll-behavior: smooth` on <html> (globals.css) and animates the
    // correction instead of jumping, which is the bug this effect exists to
    // prevent. Only 'instant' bypasses that CSS property.
    if (!allowed) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [allowed])

  useEffect(() => {
    setEntered(true)
  }, [])

  if (!allowed) {
    return null
  }

  const handleBackClick = (e: MouseEvent) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isExiting ? [1, 0, 0] : entered ? 1 : 0 }}
      transition={
        isExiting
          ? exitVariant === 'case-study'
            ? CASE_STUDY_EXIT_TRANSITION
            : EXIT_TRANSITION
          : ENTER_TRANSITION
      }
      className={`md:h-screen md:overflow-hidden transition-colors duration-[400ms] ease-out ${
        entered ? 'bg-cs-bg' : 'bg-pure-black'
      }`}
    >
      <header className="fixed top-0 left-0 right-0 z-50 flex h-[var(--case-study-header-height)] items-center bg-cs-bg px-6 max-md:px-section-x">
        <Link href="/" onClick={handleBackClick} className="flex items-center gap-2 font-sans text-body3 text-pure-black">
          <Icon name="arrow-left" className="h-[1em] w-[1em]" />
          <span className="font-bold">Diego Suarez</span>
          <span>/</span>
          <span>Digital Product Design</span>
        </Link>
      </header>

      <CaseStudyLayout
        sidebar={
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              <h1 className="font-sans font-bold text-h4 text-pure-black">
                {title}
              </h1>

              <p className="font-sans text-body3 text-pure-black">
                {industry} ({year})
              </p>

              <TagList
                tags={roles}
                theme="light"
                leading={<span className="font-sans font-bold text-body3 text-pure-black">Role:</span>}
              />
            </div>

            {/* min-h-0: when the column is short, this block gives up height
                first — only the paragraphs scroll (ScrollFade); the heading,
                Tools and contact always stay in view. */}
            <div className="flex min-h-0 flex-col gap-4">
              <h2 className="font-sans font-bold text-headline text-pure-black">Overview</h2>
              <ScrollFade className="flex flex-col gap-4">
                {overviewParagraphs.map((paragraph, index) => (
                  <p key={index} className="font-sans text-body3 text-pure-black">
                    {paragraph}
                  </p>
                ))}
              </ScrollFade>
              <p className="font-sans text-body3 text-pure-black">
                <span className="font-bold">Tools:</span> {tools}
              </p>
            </div>

            <ContactLinks theme="light" />
          </motion.div>
        }
      >
        {children(setEmbed)}
      </CaseStudyLayout>

      <EmbedModal embed={embed} onClose={() => setEmbed(null)} />
      <MobilePopup />
    </motion.div>
  )
}
