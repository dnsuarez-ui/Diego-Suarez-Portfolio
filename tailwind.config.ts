import type { Config } from 'tailwindcss'

type FontSizeToken = [fontSize: string, config: { lineHeight: string; letterSpacing: string }]

/** Maps a Figma text style name to its custom properties in globals.css. */
function typeToken(name: string): FontSizeToken {
  return [
    `var(--text-${name}-size)`,
    { lineHeight: `var(--text-${name}-leading)`, letterSpacing: `var(--text-${name}-tracking)` },
  ]
}

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'pure-black': 'var(--color-pure-black)',
        'off-white': 'var(--color-off-white)',
        'cs-bg': 'var(--color-off-white)',
        'light-gray': 'var(--color-light-gray)',
        'accent-orange': 'var(--color-accent-orange)',
        surface: 'var(--color-surface)',
        'border-dark': 'var(--color-border-dark)',
        'border-light': 'var(--color-border-light)',
        error: 'var(--color-error)',
        'off-white-hover': 'var(--color-off-white-hover)',
      },
      fontFamily: {
        sans: ['var(--font-instrument-sans)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      // Type scale — names and values mirror the Figma text styles 1:1.
      // Values live in app/globals.css (custom properties) so the mobile
      // heading scale is declared once there; nothing here or in components
      // ever restates a size, line height or breakpoint.
      fontSize: {
        h1: typeToken('h1'),
        h2: typeToken('h2'),
        h3: typeToken('h3'),
        h4: typeToken('h4'),
        h5: typeToken('h5'),
        headline: typeToken('headline'),
        body1: typeToken('body1'),
        body2: typeToken('body2'),
        body3: typeToken('body3'),
        caption: typeToken('caption'),
        code: typeToken('code'),
      },
      transitionDuration: {
        // Every hover transition on the site — one value, see globals.css.
        hover: 'var(--duration-hover)',
      },
      spacing: {
        'section-x': 'var(--section-x)', // home side margin — globals.css
        'section-y': 'clamp(56px, 5.5vw, 80px)',
        'stack-xl': 'clamp(40px, 4.8vw, 72px)',
        'stack-lg': 'clamp(32px, 4vw, 58px)',
        'stack-md': 'clamp(24px, 4vw, 40px)',
      },
      boxShadow: {
        // Figma-style comment — x0 y2 blur8, pure-black at 10%
        comment: '0 2px 8px color-mix(in srgb, var(--color-pure-black) 10%, transparent)',
      },
    },
  },
  plugins: [],
  // hover: variants only apply on devices that can hover (mouse/trackpad), so a
  // tap or a scroll on touch never leaves a hover state stuck on.
  future: {
    hoverOnlyWhenSupported: true,
  },
}

export default config
