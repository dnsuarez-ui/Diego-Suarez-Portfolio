import { forwardRef, type ButtonHTMLAttributes } from 'react'

export interface PrimaryActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Layout only (width, flex, alignment) — never color, type or spacing. */
  className?: string
}

/**
 * Figma: Buttons / primary-action. The site's only primary button.
 * Body3 regular, pure-black on accent-orange, padding 12/16 (44px tall),
 * square corners. Hover: 90% opacity. Disabled: light-gray fill,
 * border-dark text.
 */
const PrimaryAction = forwardRef<HTMLButtonElement, PrimaryActionProps>(function PrimaryAction(
  { className = '', type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-accent-orange px-4 py-3 font-sans font-normal text-body3 text-pure-black transition-opacity duration-hover enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:bg-light-gray disabled:text-border-dark ${className}`}
      {...props}
    />
  )
})

export default PrimaryAction
