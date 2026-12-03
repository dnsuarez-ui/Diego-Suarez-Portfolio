import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
  /** Optional content after the line (e.g. the footer's name/role lockup). */
  trailing?: ReactNode
  className?: string
}

export default function SectionLabel({ children, trailing, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="font-sans font-normal text-caption uppercase text-light-gray whitespace-nowrap">
        {children}
      </span>
      <div className="flex-1 h-px bg-border-dark" />
      {trailing}
    </div>
  )
}
