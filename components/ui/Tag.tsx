import type { ReactNode } from 'react'
import type { Theme } from '@/lib/theme'

const TAG_THEME: Record<Theme, string> = {
  dark: 'border-light-gray text-light-gray',
  light: 'border-pure-black text-pure-black',
}

interface TagProps {
  children: React.ReactNode
  theme: Theme
}

/** Figma: pill. Caption regular, uppercase, 1px border, padding 4/8. */
export default function Tag({ children, theme }: TagProps) {
  return (
    <span className={`inline-block border px-2 py-1 font-sans font-normal text-caption uppercase ${TAG_THEME[theme]}`}>
      {children}
    </span>
  )
}

interface TagListProps {
  tags: string[]
  theme: Theme
  /** Optional first item in the same row (e.g. a "Role:" label); wrapped rows start under it. */
  leading?: ReactNode
  /** Layout only (alignment, margins) — never color, type or spacing. */
  className?: string
}

/** Figma: pills-container. 16px between pills, 8px between wrapped rows. */
export function TagList({ tags, theme, leading, className = '' }: TagListProps) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      {leading}
      {tags.map((tag) => (
        <Tag key={tag} theme={theme}>
          {tag}
        </Tag>
      ))}
    </div>
  )
}
