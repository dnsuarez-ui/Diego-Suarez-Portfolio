import type { AnchorHTMLAttributes } from 'react'
import HoverUnderline from '@/components/ui/HoverUnderline'

export interface TertiaryActionProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  /** Layout only (alignment, margins) — never color, type or spacing. */
  className?: string
}

/**
 * Figma: Buttons / tertiary-action. Body3 regular, off-white text, no
 * underline at rest. Hover: the site's accent-orange underline (HoverUnderline).
 */
export default function TertiaryAction({ className = '', children, ...props }: TertiaryActionProps) {
  return (
    <a className={`group relative inline-block font-sans font-normal text-body3 text-off-white ${className}`} {...props}>
      {children}
      <HoverUnderline />
    </a>
  )
}
