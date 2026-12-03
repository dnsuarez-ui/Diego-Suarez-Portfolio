import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import { motion, useAnimate, useScroll, useMotionValue, stagger } from 'framer-motion'
import Image from 'next/image'
import ComplexWord from '@/components/ui/ComplexWord'
import Icon from '@/components/ui/Icon'
import { useFinePointer } from '@/lib/useFinePointer'

// Six lines, in reading order. The design is three columns of two. When those
// don't fit side by side, the same lines regroup into two columns of three —
// a column is never left to wrap under the others — and when even two don't
// fit, those two groups stack.
const metadataLines = [
  'Based in Argentina',
  'Working remotely',
  '15+ years designing for humans',
  'From graphic design to product strategy',
  'Craft-obsessed',
  'Curiosity-driven',
] as const

type ColumnCount = 1 | 2 | 3
/** Indexes into metadataLines, one array per group, top to bottom. */
type MetadataGroups = readonly (readonly number[])[]

const THREE_COLUMNS: MetadataGroups = [[0, 1], [2, 3], [4, 5]]
const TWO_COLUMNS: MetadataGroups = [[0, 1, 4], [2, 3, 5]]

const METADATA_GROUPS: Record<ColumnCount, MetadataGroups> = {
  3: THREE_COLUMNS,
  2: TWO_COLUMNS,
  1: TWO_COLUMNS, // the two groups, stacked
}

const METADATA_GRID_COLUMNS: Record<ColumnCount, string> = {
  3: 'grid-cols-[repeat(3,max-content)]',
  2: 'grid-cols-[repeat(2,max-content)]',
  1: 'grid-cols-[minmax(0,1fr)]',
}

interface MetadataPlacement {
  style: CSSProperties
  /** First line of a stacked group (one column only): group spacing above it. */
  startsStackedGroup: boolean
}

function metadataPlacement(columnCount: ColumnCount, line: number): MetadataPlacement {
  const groups = METADATA_GROUPS[columnCount]
  let rowsBefore = 0
  for (let group = 0; group < groups.length; group++) {
    const row = groups[group].indexOf(line)
    if (row !== -1) {
      if (columnCount === 1) {
        return {
          style: { gridColumn: 1, gridRow: rowsBefore + row + 1 },
          startsStackedGroup: group > 0 && row === 0,
        }
      }
      return { style: { gridColumn: group + 1, gridRow: row + 1 }, startsStackedGroup: false }
    }
    rowsBefore += groups[group].length
  }
  return { style: {}, startsStackedGroup: false }
}

/**
 * How many metadata columns fit, measured — never a breakpoint. `measureRef`
 * holds an invisible copy of the lines at their natural (unwrapped) width;
 * both it and the grid are observed, so a resize or the web font arriving
 * re-evaluates. Lines keep their DOM nodes across layouts (only grid
 * placement changes), so the entrance animation is never lost.
 */
function useMetadataColumnCount(
  gridRef: RefObject<HTMLDivElement>,
  measureRef: RefObject<HTMLDivElement>
): ColumnCount {
  const [columnCount, setColumnCount] = useState<ColumnCount>(3)

  useEffect(() => {
    const grid = gridRef.current
    const measure = measureRef.current
    if (!grid || !measure) return

    const measured = Array.from(measure.children)

    const update = () => {
      const widths = measured.map((el) => el.getBoundingClientRect().width)
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
      const available = grid.getBoundingClientRect().width
      const fits = (groups: MetadataGroups): boolean => {
        const columnsWidth = groups.reduce(
          (sum, group) => sum + Math.max(...group.map((line) => widths[line])),
          0
        )
        return columnsWidth + gap * (groups.length - 1) <= available
      }
      setColumnCount(fits(THREE_COLUMNS) ? 3 : fits(TWO_COLUMNS) ? 2 : 1)
    }

    const observer = new ResizeObserver(update)
    observer.observe(grid)
    measured.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [gridRef, measureRef])

  return columnCount
}

const PARALLAX_MAX = 8 // px
const PARALLAX_LERP = 0.08
const SCROLL_PARALLAX_FACTOR = 0.25
const SCROLL_PARALLAX_LERP = 0.06 // scroll parallax smoothing, via RAF

export default function Hero() {
  const [scope, animate] = useAnimate()
  const photoMoveRef = useRef<HTMLDivElement>(null)
  const metadataRef = useRef<HTMLDivElement>(null)
  const metadataMeasureRef = useRef<HTMLDivElement>(null)
  const metadataColumns = useMetadataColumnCount(metadataRef, metadataMeasureRef)

  // Photo parallax (scroll and magnetic) is desktop only — capability-based,
  // like every other pointer-dependent behavior. On touch the photo is static.
  const isFinePointer = useFinePointer()

  const { scrollY } = useScroll()
  const photoScrollY = useMotionValue(0)

  // Scroll parallax — lerped via RAF instead of a direct transform for smoother interpolation
  useEffect(() => {
    if (!isFinePointer) {
      photoScrollY.set(0)
      return
    }
    let raf = 0
    let current = 0
    const tick = () => {
      const target = scrollY.get() * SCROLL_PARALLAX_FACTOR
      current += (target - current) * SCROLL_PARALLAX_LERP
      photoScrollY.set(current)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isFinePointer, scrollY, photoScrollY])

  // Entrance sequence — runs once on load
  useEffect(() => {
    animate('.line-1', { opacity: 1, y: 0 }, { delay: 0.3, duration: 0.6, ease: 'easeOut' })
    animate('.line-2', { opacity: 1, y: 0 }, { delay: 0.7, duration: 0.6, ease: 'easeOut' })
    animate('.line-3', { opacity: 1, y: 0 }, { delay: 1.1, duration: 0.6, ease: 'easeOut' })

    animate('.portrait-wrap', { opacity: 1, y: 0 }, { delay: 1.9, duration: 0.8, ease: 'easeOut' })
    animate(
      '.hero-metadata-item',
      { opacity: 1 },
      { delay: stagger(0.08, { startDelay: 2.3 }), duration: 0.5, ease: 'easeOut' }
    )
    animate('.scroll-ind', { opacity: 1 }, { delay: 2.7, duration: 0.4, ease: 'easeOut' })
    animate('.hero-topbar', { opacity: 1 }, { delay: 3.0, duration: 0.4, ease: 'easeOut' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Magnetic parallax — photo moves opposite the cursor within the hero bounds
  useEffect(() => {
    const hero = scope.current
    const img = photoMoveRef.current
    if (!hero || !img || !isFinePointer) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let inside = false
    let raf = 0

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      target.x = nx * -PARALLAX_MAX
      target.y = ny * -PARALLAX_MAX
      inside = true
    }

    const onLeave = () => {
      inside = false
      target.x = 0
      target.y = 0
      current.x = 0
      current.y = 0
      img.style.transition = 'transform 0.6s ease-out'
      img.style.transform = 'translate(0px, 0px)'
    }

    const tick = () => {
      if (inside) {
        current.x += (target.x - current.x) * PARALLAX_LERP
        current.y += (target.y - current.y) * PARALLAX_LERP
        img.style.transition = 'none'
        img.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px)`
      }
      raf = requestAnimationFrame(tick)
    }

    hero.addEventListener('mousemove', onMove)
    hero.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
      img.style.transition = ''
      img.style.transform = ''
    }
  }, [scope, isFinePointer])

  return (
    <section ref={scope} className="bg-pure-black overflow-hidden">
      <div className="flex flex-col gap-stack-xl py-section-y max-w-[var(--page-max-width)] mx-auto">
        {/* Two-column layout: text keeps growing, photo stays near its original size — wraps to stacked when there's no room, no breakpoints */}
        <div className="flex flex-wrap items-center gap-stack-md">
          {/* Text column — grows to fill remaining space, like the original flex-1 */}
          <div className="flex flex-col gap-stack-lg min-w-0 pl-section-x flex-[1_1_min(100%,600px)]">
            {/* Top bar — wordmark, maps to "nav" in the entrance sequence */}
            <motion.div className="hero-topbar flex items-center gap-2" initial={{ opacity: 0 }}>
              <span className="font-sans font-bold text-body1 text-off-white">Diego Suarez</span>
              <span className="font-sans font-normal text-body1 text-border-dark">/</span>
              <span className="font-sans font-normal text-body1 text-light-gray">Digital Product Design</span>
            </motion.div>

            {/* Tagline */}
            <div className="font-sans text-h2">
              <motion.div className="line-1" initial={{ opacity: 0, y: 12 }}>
                <span className="font-bold text-off-white">I make</span>
              </motion.div>
              <motion.div className="line-2" initial={{ opacity: 0, y: 12 }}>
                <ComplexWord />{' '}
                <span className="font-bold text-off-white">products</span>
              </motion.div>
              <motion.div className="line-3" initial={{ opacity: 0, y: 12 }}>
                <span className="font-bold text-off-white">feel </span>
                <span className="font-bold text-off-white text-h1">
                  obvious
                </span>
                <span className="font-bold text-off-white text-h1">.</span>
              </motion.div>
            </div>

            {/* Metadata — three columns of two, two of three when that doesn't fit, stacked when neither does (see useMetadataColumnCount) */}
            <div
              ref={metadataRef}
              className={`hero-metadata relative grid gap-x-stack-lg gap-y-6 ${METADATA_GRID_COLUMNS[metadataColumns]}`}
            >
              {metadataLines.map((line, i) => {
                const placement = metadataPlacement(metadataColumns, i)
                return (
                  <span
                    key={line}
                    style={placement.style}
                    className={`hero-metadata-item font-sans font-normal text-body2 text-light-gray opacity-0 ${
                      placement.startsStackedGroup ? 'mt-[calc(theme(spacing.stack-lg)-theme(spacing.6))]' : ''
                    }`}
                  >
                    {line}
                  </span>
                )
              })}

              {/* Natural width of each line, for useMetadataColumnCount — never visible */}
              <div
                ref={metadataMeasureRef}
                aria-hidden="true"
                className="invisible pointer-events-none absolute left-0 top-0 flex w-max flex-col items-start"
              >
                {metadataLines.map((line) => (
                  <span key={line} className="whitespace-nowrap font-sans font-normal text-body2">
                    {line}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Portrait — stays near its original 523px size on desktop, full width + aspect ratio once it wraps to its own line */}
          <motion.div
            className="portrait-wrap min-w-0 flex-[0_1_min(100%,523px)]"
            initial={{ opacity: 0, y: 10 }}
          >
            <div className="relative w-full aspect-[523/549]">
              {/* Ambient light — static, behind the photo, bleeds beyond its edges.
                  Hard-clipped to the intended 120% footprint: a plain radial-gradient's
                  "transparent" stop reaches true zero alpha at 1/√2 (~70.7%) of a box's
                  farthest-corner radius, so the old "transparent 70%" stop left the box's
                  own edge a hair short of fully transparent — WebKit/mobile rounds that
                  differently than desktop and shows it as a hard ring. The inner gradient
                  is oversized (fades out well before its own edge) and clipped by the
                  outer box, so nothing ever paints past the original visible area. */}
              <div
                className="absolute overflow-hidden pointer-events-none"
                style={{
                  width: '120%',
                  height: '120%',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div
                  className="absolute"
                  style={{
                    width: '140%',
                    height: '140%',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    opacity: 0.28,
                    background: 'radial-gradient(ellipse at center, var(--color-accent-orange) 0%, transparent 50%)',
                  }}
                />
              </div>

              {/* Photo container — stays fixed; only the image inside moves (parallax) */}
              <motion.div
                className="absolute inset-0 overflow-hidden"
                data-cursor="photo"
                style={{ y: photoScrollY }}
              >
                <div ref={photoMoveRef} className="absolute" style={{ top: '-10px', left: '-10px', right: '-10px', bottom: '-10px' }}>
                  <Image
                    src="/images/figma/hero-portrait-5b0ebc.png"
                    alt="Diego Suarez, Digital Product Designer"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Proof / scroll indicator — "Proof" stays static, only the arrow loops */}
        <motion.div className="scroll-ind flex flex-col items-center gap-1" initial={{ opacity: 0 }}>
          <span className="font-sans font-normal text-body3 text-light-gray">Proof</span>
          <motion.span
            className="font-sans font-normal text-body3 text-accent-orange inline-block"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon name="arrow-down" className="h-[1em] w-[1em]" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
