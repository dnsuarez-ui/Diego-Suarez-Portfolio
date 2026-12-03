'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Icon from '@/components/ui/Icon'
import type { FigmaEmbed } from '@/lib/figmaEmbed'
import { useSystemCursor } from '@/lib/useSystemCursor'

interface EmbedModalProps {
  embed: FigmaEmbed | null
  onClose: () => void
}

const OVERLAY_BG = 'color-mix(in srgb, var(--color-pure-black) 80%, transparent)'

export default function EmbedModal({ embed, onClose }: EmbedModalProps) {
  // The iframe is cross-origin: the custom cursor can't track the mouse inside
  // it, so the native cursor takes over for the whole modal while it's open.
  useSystemCursor(embed !== null)

  useEffect(() => {
    if (!embed) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [embed, onClose])

  return (
    <AnimatePresence>
      {embed && (
        <motion.div
          className="fixed inset-0 z-[9998] flex items-center justify-center"
          style={{ backgroundColor: OVERLAY_BG }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={embed.title}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.25, ease: 'easeOut' } }}
            exit={{ opacity: 0, scale: 1, transition: { duration: 0.2, ease: 'easeIn' } }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[85vh] w-[85vw] flex-col gap-4 bg-cs-bg px-3 pb-3 pt-1"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 shrink-0 items-center justify-center text-pure-black"
              >
                <Icon name="close" className="h-6 w-6" />
              </button>
            </div>

            {/* Keyed by URL so each embed starts with a fresh loading state. */}
            <EmbedFrame key={embed.url} embed={embed} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function EmbedFrame({ embed }: { embed: FigmaEmbed }) {
  // Cross-origin: real progress is unobservable, so the bar is indeterminate
  // and stays up until the iframe's own load event fires.
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="relative min-h-0 flex-1">
      <iframe
        src={embed.url}
        title={embed.title}
        allowFullScreen
        onLoad={() => setLoaded(true)}
        className="block h-full w-full border-0"
      />

      <AnimatePresence>
        {!loaded && (
          <motion.div
            role="progressbar"
            aria-label="Loading"
            className="absolute left-0 right-0 top-0 h-[2px] overflow-hidden bg-border-light"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } }}
          >
            <motion.div
              className="absolute top-0 h-full w-1/3 bg-accent-orange"
              initial={{ left: '-33.333%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.2, ease: 'easeInOut', repeat: Infinity }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
