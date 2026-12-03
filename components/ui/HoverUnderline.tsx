/**
 * The site's link hover: a 1px accent-orange underline that grows from the
 * left, 4px below the text. Place it as the last child of a `group relative`
 * element; it doesn't add to that element's height.
 */
export default function HoverUnderline() {
  return (
    <span
      aria-hidden="true"
      className="absolute -bottom-1 left-0 h-px w-0 bg-accent-orange group-hover:w-full group-hover:transition-[width] group-hover:duration-hover group-hover:ease-out"
    />
  )
}
