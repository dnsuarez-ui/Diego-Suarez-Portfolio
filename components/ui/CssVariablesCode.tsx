'use client'

import { animate, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export interface CssVariable {
  name: string
  /** Shown as text — e.g. a brand's hex color. Content, not styling. */
  value: string
}

export interface CssVariableGroup {
  /** Rendered as a CSS comment heading the column, e.g. "Brand Colors". */
  comment: string
  variables: CssVariable[]
}

interface CssVariablesCodeProps {
  groups: CssVariableGroup[]
  /** Fires when the values of a new `groups` have finished typing in. */
  onTypingComplete?: () => void
}

/** Total time for the changed values to type in, all in parallel. */
const TYPING_DURATION_S = 0.4

const valueKey = (groupIndex: number, name: string) => `${groupIndex}:${name}`

function toValueMap(groups: CssVariableGroup[]): Map<string, string> {
  const map = new Map<string, string>()
  groups.forEach((group, groupIndex) =>
    group.variables.forEach((variable) => map.set(valueKey(groupIndex, variable.name), variable.value)),
  )
  return map
}

/**
 * A code panel of CSS custom properties: `surface` background, JetBrains Mono
 * in the `code` text style — comments light-gray, names off-white, values
 * accent-orange. Columns wrap onto new rows when the container is narrow.
 *
 * When `groups` changes, only the values that differ are erased and typed back
 * in (in parallel, TYPING_DURATION_S), so what changes between two sets is the
 * thing that moves. Values that stay the same never flicker. With reduced
 * motion the new values appear at once.
 */
export default function CssVariablesCode({ groups, onTypingComplete }: CssVariablesCodeProps) {
  const prefersReducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(1)
  const [changedKeys, setChangedKeys] = useState<Set<string>>(new Set())
  const previousValues = useRef<Map<string, string>>(toValueMap(groups))
  const onCompleteRef = useRef(onTypingComplete)
  onCompleteRef.current = onTypingComplete

  useEffect(() => {
    const nextValues = toValueMap(groups)
    const changed = new Set<string>()
    nextValues.forEach((value, key) => {
      if (previousValues.current.get(key) !== value) changed.add(key)
    })
    previousValues.current = nextValues

    if (changed.size === 0 || prefersReducedMotion) {
      setChangedKeys(new Set())
      setProgress(1)
      onCompleteRef.current?.()
      return
    }

    setChangedKeys(changed)
    setProgress(0)
    const controls = animate(0, 1, {
      duration: TYPING_DURATION_S,
      ease: 'linear',
      onUpdate: setProgress,
      onComplete: () => onCompleteRef.current?.(),
    })
    return () => controls.stop()
  }, [groups, prefersReducedMotion])

  const visibleValue = (groupIndex: number, variable: CssVariable): string => {
    if (!changedKeys.has(valueKey(groupIndex, variable.name))) return variable.value
    return variable.value.slice(0, Math.ceil(progress * variable.value.length))
  }

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-4 bg-surface p-4 font-mono text-code">
      {groups.map((group, groupIndex) => (
        <div key={group.comment} className="min-w-0 flex-[1_1_220px] whitespace-pre">
          <p className="text-light-gray">{`/* ${group.comment} */`}</p>
          {group.variables.map((variable) => (
            <p key={variable.name} className="text-off-white">
              {`${variable.name}: `}
              <span className="text-accent-orange">{visibleValue(groupIndex, variable)}</span>;
            </p>
          ))}
        </div>
      ))}
    </div>
  )
}
