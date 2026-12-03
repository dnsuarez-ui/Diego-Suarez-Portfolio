import { forwardRef, type InputHTMLAttributes } from 'react'

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Error state: border and text switch to the error token. */
  invalid?: boolean
  /** Layout only (width, flex, alignment) — never color, type or spacing. */
  className?: string
}

/**
 * Figma: Web Components / text-input. Body3 regular, 1px light-gray border,
 * no fill, padding 12 (44px tall — sits flush next to PrimaryAction).
 * Focus: border to off-white (keeps accent-orange to one element per
 * viewport). Error: border and text to error. Disabled: unchanged visually,
 * per Figma — only the cursor changes.
 */
const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { invalid = false, className = '', ...props },
  ref,
) {
  const stateClasses = invalid
    ? 'border-error text-error'
    : 'border-light-gray text-off-white focus:border-off-white'

  // Figma draws the stroke inside the 12px padding; in CSS the 1px border
  // sits outside it, so padding is 11px to keep the 44px outer size.
  return (
    <input
      ref={ref}
      aria-invalid={invalid}
      className={`min-w-0 border bg-transparent p-[11px] font-sans font-normal text-body3 placeholder:text-light-gray focus:outline-none transition-colors duration-hover disabled:cursor-not-allowed ${stateClasses} ${className}`}
      {...props}
    />
  )
})

export default TextInput
