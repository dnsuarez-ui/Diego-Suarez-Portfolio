'use client'

import { useState } from 'react'
import HoverUnderline from '@/components/ui/HoverUnderline'
import Icon from '@/components/ui/Icon'
import type { Theme } from '@/lib/theme'

const CONTACT_EMAIL = 'dnsuarez@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/dnsuarez/'
const COPIED_FEEDBACK_MS = 1000

const THEME: Record<Theme, { text: string; copy: string; tooltip: string }> = {
  dark: {
    text: 'text-off-white',
    copy: 'text-light-gray hover:text-off-white',
    tooltip: 'border-border-dark bg-surface',
  },
  light: {
    text: 'text-pure-black',
    copy: 'text-light-gray hover:text-pure-black',
    tooltip: 'border-border-light bg-cs-bg',
  },
}

interface ContactLinksProps {
  theme: Theme
}

/**
 * Email (with copy-to-clipboard) and LinkedIn — one component for the home
 * Contact section and the case study sidebar. Body2 semibold, 32px apart.
 */
export default function ContactLinks({ theme }: ContactLinksProps) {
  const [copied, setCopied] = useState(false)
  const colors = THEME[theme]

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(CONTACT_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS)
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-8 gap-y-3 font-sans font-semibold text-body2 ${colors.text}`}>
      <div className="flex items-center gap-1">
        <a href={`mailto:${CONTACT_EMAIL}`} className="group relative inline-block">
          {CONTACT_EMAIL}
          <HoverUnderline />
        </a>

        <div className="group/copy relative">
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className={`flex h-6 w-6 items-center justify-center transition-colors duration-hover ${colors.copy}`}
          >
            <Icon name="copy" className="h-3.5 w-3.5" />
          </button>
          <span
            role="tooltip"
            className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap border px-2 py-1 font-normal text-caption uppercase transition-opacity duration-hover ${colors.tooltip} ${
              copied ? 'opacity-100 text-accent-orange' : 'opacity-0 text-light-gray group-hover/copy:opacity-100'
            }`}
          >
            {copied ? 'Copied!' : 'Copy email'}
          </span>
        </div>
      </div>

      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="group relative inline-block">
        Linkedin
        <Icon name="arrow-up-right" className="inline h-[1em] w-[1em] align-[-0.1em]" />
        <HoverUnderline />
      </a>
    </div>
  )
}
