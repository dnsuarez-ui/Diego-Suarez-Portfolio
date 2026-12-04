# Diego Suarez — Portfolio

Personal portfolio for Diego Suarez, Digital Product Designer (15+ years).
Audience: top-tier recruiters, hiring managers and product leaders at international companies.
One idea, communicated relentlessly: **"I make complex products feel obvious."**

Copy, per-page content and case study text live in `docs/CONTENT.md`.
This file is architecture and rules only.

---

## 1. How we work — read this first

- **Every prompt starts with:** `Do not stop or restart the dev server at any point.`
- **Diego makes all design decisions.** Claude executes. Never invent visual design, copy, spacing or interaction behavior that wasn't specified.
- **No code without prior approval.** Discuss and agree before implementing.
- **Diagnose before implementing.** When something is broken, investigate and report the root cause first. Do not guess-fix.
- **Design tokens by NAME, never hex values.** Write `accent-orange`, not `#FB6F00`.
- **Never hand-copy shared logic.** If two places need the same behavior, extract it into one shared module that both consume. Copy-paste is how this project broke before.
- **Scope discipline.** Every task states explicitly what must NOT be touched. Respect it. If a fix genuinely requires touching something out of scope, report why and wait.
- **No magic-number timeouts.** Never `setTimeout(300)` to wait for layout. Observe the actual DOM/animation state.
- **No abbreviations in prompts or handoffs.** Never `[rest unchanged...]`.
- **TypeScript:** explicit types, no `any`.

**Consistency is the highest-order principle** — visual, architectural and in code.
A Senior Developer reviewing this codebase must find it impeccable.

---

## 2. Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS — **one structural breakpoint, `md` (768px), fluid on either side of it.** `md` is the only breakpoint: it switches the layout (one column ↔ two, window ↔ `main` as scroll container) and the heading scale (see §4 Typography). Never add another breakpoint, and never restate 768 by hand — in CSS use `@media screen(md)`, in markup `md:` / `max-md:`. Within each side, spacing and containers stay fluid (`clamp()`, relative units).
- Framer Motion — all animation
- Instrument Sans (400, 500, 600, 700 — normal style only, no italic) via Google Fonts
- JetBrains Mono (400 only) via Google Fonts — code panels only (`font-mono`, `code` text style)
- Vercel + GitHub

**Analytics:** `@vercel/analytics` and `@vercel/speed-insights` mount in `app/layout.tsx` after `{children}`, on every route including password-protected case studies. No `track()` calls (custom events are Vercel Pro-only). No consent banner — Vercel Web Analytics is cookieless. Both must be enabled manually in the Vercel dashboard after deploy; they record in production only, never on localhost.

**Environment:** `PROTECTED_PASSWORD` must be set in Vercel → Settings → Environment Variables. `.env.local` is gitignored and never pushed.

---

## 3. Architecture invariants — non-negotiable

These exist because each one was a real bug that cost real time. Do not undo them.

### 3.1 `CaseStudyPageShell` — one shell, all case studies

`components/layouts/CaseStudyPageShell.tsx` owns:
- Outer `motion.div`, `entered` / `isExiting` transition wiring
- `handleBackClick`
- Header / breadcrumb
- Full sidebar: title, meta, roles, overview, tools, contact row
- `EmbedModal` state and `<EmbedModal/>` (see 3.3)
- Scroll-to-top on mount (see 3.2)

Right-column content arrives as a render-prop: `children: (openEmbed) => ReactNode`.

**Case study pages are DATA-ONLY** — a `roles` array, an `overviewParagraphs` array, and image-section JSX. They must contain zero transition constants, zero helper/icon definitions, zero state wiring, zero sidebar markup.

`rental-modernization` is the reference pattern. **Never hand-copy the shell into a new case study.**

Shared UI in `components/ui/`: `Bold`, `CaseImage`, `Comment`, `FadeUp`, `MobilePopup`, `ContactLinks`, `Tag`/`TagList`, `TertiaryAction`, `HoverUnderline`, `Tabs`, `CssVariablesCode`, `BrandSwitcher`. Icons (including the copy-email glyph) always go through the shared `Icon` component (`components/ui/Icon.tsx`) — never a one-off bespoke SVG component.

Right-column scroll reveals in every case study use `FadeUp` (`components/ui/FadeUp.tsx`) — never a hand-rolled `motion.div`. Each comment/image is its own `<FadeUp>`; within one visual section (a comment + its image(s)), stagger children by `delay={0.08 * index}`, resetting to 0 at the start of each new section. This is standardized across Serveo, `rental-modernization` and `rental-modernization-2` — apply it identically to every future case study.

**Spacing rhythm inside the right column is two-tier, always:** a comment and the image(s) it directly precedes are wrapped in their own `<div className="flex flex-col gap-4">` (16px, tight pairing); the outer column stacking those groups uses `gap-8` (32px, section separation). Never flatten a section into a single `gap-8` list — a comment must always read as visually attached to its own image, not evenly spaced from everything around it.

Case study **metadata that appears in two places — title, industry, year, roles, thumbnail — lives in exactly one place: `lib/caseStudies.ts`**. Both `Work.tsx` (home cards) and each case study's own `page.tsx` import from it via `getCaseStudy(slug)`; neither retypes these fields locally. This existed as two independently hand-typed copies before and drifted out of sync twice — do not reintroduce a second copy for a new case study's card or page.

Transition constants `EXIT_TRANSITION` / `ENTER_TRANSITION` / `EXIT_DURATION_MS` live in `components/providers/PageTransition.tsx`.

### 3.2 Scroll — one strategy, each destination owns its position### 3.2 Scroll — one strategy, each destination owns its position

`{ scroll: false }` on **every** `router.push`, both directions. Next's built-in scroll restoration is permanently disabled so it can never race the custom logic. Then each destination claims its own position:

- **Forward (home → case study):** `useCaseStudyNavigation()` in `components/providers/PageTransition.tsx` saves `window.scrollY` to `sessionStorage["homeScrollPosition"]`, then navigates. Consumed identically by `Work.tsx` (Serveo row) and `CaseStudyCard.tsx` (protected cards). No component may save that key or call navigate directly.
- **Arriving at a case study:** `CaseStudyPageShell` resets scroll to top on mount, using `behavior: 'instant'`. **`'instant'` is mandatory** — `'auto'` defers to the global `scroll-behavior: smooth` in `globals.css` and turns the reset into a ~750ms visible animation that also eats the entrance animation. The reset must run on the commit where real content mounts, not on an earlier empty commit (protected pages render `null` first while the access guard resolves).
- **Back (breadcrumb → home):** also `{ scroll: false }`. No `router.back()`, no plain `<Link>`.
- **Arriving home:** `app/page.tsx` restores `homeScrollPosition` using a `requestAnimationFrame` frame-count debounce — it polls `document.documentElement.scrollHeight` and only scrolls once the height has been identical for 3 consecutive frames. This survives the protected-work unlock re-render and the 300ms card height animation. **Never replace this with a millisecond delay.**

**Do not "fix" scroll by removing `{ scroll: false }`.** That reintroduces the race that sent users to the hero.

**Always verify scroll behavior at both a desktop width and a narrow/mobile width.** Above the `md` breakpoint the scroll container is `main` (`overflow-y-scroll`), so a broken `window.scrollTo` is invisible; below it the window scrolls and the bug appears.

### 3.3 Shared `EmbedModal` — FigJam pop-up

`components/ui/EmbedModal.tsx` — one component, all case studies, no variants. It replaced the old zoom/pan `Lightbox`, which never worked as intended and has been deleted — do not bring it back.

- An image either **opens a FigJam embed** or **has no action**. Only images given an `embedUrl` (plus `onOpenEmbed`) on `CaseImage` are clickable; every other image is a plain image with the non-clickable cursor state (`data-cursor="photo"`).
- Hover on an image that opens the pop-up: opacity to 90%, `duration-hover` (in sync with the "Explore" cursor). Images with no action have no hover.
- **Desktop only.** Clickability is gated by `useFinePointer()` (`lib/useFinePointer.ts`, `(hover: hover) and (pointer: fine)`) — capability-based, never width-based. On touch devices images have no interaction.
- Pop-up: `85vw × 85vh` panel on `cs-bg`, padding 4px top / 12px right, bottom and left, X button top-right (40×40 hit area, 24×24 icon), iframe fills the rest. Overlay is `pure-black` at 80%. Enter/exit: overlay and panel fade, panel scales 0.96→1 (0.25s easeOut in, 0.2s easeIn out). No comment inside the pop-up.
- Closes via Esc, backdrop click, and X button — all three.
- **Cursor:** the iframe is cross-origin and never forwards mouse events, so while the pop-up is open the native system cursor replaces the custom cursor across the whole overlay. This goes through `useSystemCursor()` (`lib/useSystemCursor.ts`), which sets `data-system-cursor` on `<html>`; `globals.css` keys off that attribute. Never toggle the cursor any other way.
- **Loading:** a 2px indeterminate bar (`border-light` track, `accent-orange` segment) sits at the top of the iframe area until the iframe's `load` event, then fades out. Real progress is unobservable cross-origin — never fake a percentage.
- **URLs are data**, page-local, built with `figjamEmbedUrl(boardPath, nodeId)` from `lib/figmaEmbed.ts` — never hand-typed full embed URLs. Share links (`www.figma.com/board/...`) can't be embedded; only the `embed.figma.com` form works. The FigJam file must be shared "Anyone with the link can view".

### 3.4 Password protection

- Password lives in the **server** env var `PROTECTED_PASSWORD`. Never `NEXT_PUBLIC_`, never hardcoded in the frontend, never visible in the bundle.
- Frontend POSTs to `/api/auth/validate-password`, receives a token on success.
- `sessionStorage["protectedWorkAccess"]` stores `{ token, timestamp }`. TTL: 2 hours of inactivity **or** tab/window close, whichever comes first.
- 3 failed attempts → 2-hour lockout: input disabled, persistent message.
- Failed attempt animation: input shake + border to the `error` token.
- Access is read **only** through `hasValidAccess()` in `lib/protectedWorkAccess.ts`. No component may read the key directly.

Security intent: deters casual browsing and shared URLs. Not cryptographic — images remain copyable after auth, no watermarking.

### 3.5 Protected case study access guard

Protected case study pages have public URLs, so the route itself must guard — hiding the card on home is not protection.

- On mount, check `hasValidAccess()`. Invalid → redirect to `/` **before** any protected content renders (no flash).
- Protected vs public is a flag consumed by the shell, so future protected case studies inherit the guard automatically.
- **Serveo is PUBLIC** and must never be guarded. `rental-modernization` is protected.
- Client-side guard only. A server `middleware.ts` (cookie-based) can be layered on later without conflict — nothing would need redoing.

---

## 4. Design system

Always reference tokens by name.

### Colors

| Token | Value | Use |
|---|---|---|
| `pure-black` | `#000000` | Home background |
| `off-white` | `#FAF9F6` | Primary text on home |
| `light-gray` | `#808080` | Secondary text, metadata, labels |
| `accent-orange` | `#FB6F00` | Accent — **max ONE element per viewport** |
| `surface` | `#0D0D0D` | Elevated surfaces |
| `border-dark` | `#1A1A1A` | Borders on home |
| `border-light` | `#DADADA` | Borders on case study pages |
| `error` | `#FF3B30` | Input error state only |
| `off-white-hover` | `off-white` at 60% | Figma: Off-White-hover |
| `cs-bg` | `#FAF9F6` | Case study page background |

Case study pages invert the palette: `cs-bg` background with black primary text.

**Rules:** no gradients except the hero ambient light and the `ScrollFade` edge mask (transparency only, no color). No shadows, except the `shadow-comment` token on `Comment` and `MobilePopup` (both per Figma). No border-radius on structural elements — zero, everywhere.

### Typography — Instrument Sans, plus JetBrains Mono for code

Weights: 400 (body, metadata, nav) · 500 (row numbers, "Proof" label) · 600 (inline emphasis via `Bold`, comment leads, card sub-headings, email/LinkedIn links) · 700 ("I make products feel" — H2-Bold — and "complex"; "obvious" at 110% — H1-Bold; wordmark; section titles). No italic is currently used anywhere on the site — only the `normal` style is loaded from `next/font`.

**Type tokens mirror the Figma text styles 1:1 — same names, same values.** Figma (file "DS - Portfolio", LIBRARY page) is the source of truth; never invent, scale or `clamp()` a type size. Values live once, as custom properties in `app/globals.css`; `tailwind.config.ts` only maps names to them; components only use the class (`text-h3`, `text-body2`) plus a weight class.

| Token | Desktop (size / line height) | Mobile (below `md`) | Letter spacing |
|---|---|---|---|
| `h1` | 96 / 96 | 72 / 88 (H3 values) | −0.02em |
| `h2` | 88 / 108 | 56 / 68 (H4 values) | −0.02em |
| `h3` | 72 / 88 | 44 / 54 (H5 values) | −0.02em |
| `h4` | 56 / 68 | same | −0.02em |
| `h5` | 44 / 54 | same | −0.02em |
| `headline` | 24 / 28 | same | −0.02em |
| `body1` | 18 / 24 | same | 0 |
| `body2` | 16 / 24 | same | 0.08em |
| `body3` | 14 / 20 | same | 0.04em |
| `caption` | 11 / 14 | same | 0.16em (always uppercase) |
| `code` | 11 / 18 | same | 0 — JetBrains Mono (`font-mono`), code panels only |

On mobile H1–H3 each step down two levels; that mapping is declared once in `globals.css` (`@media screen(md)`) and nowhere else. Sizes are in `rem` so they respect the user's browser font-size setting.

Where they're used: `h1` hero "complex"/"obvious" · `h2` hero "I make products feel" · `h3` home section titles ("Crafted, tested, improved.", "Every step shaped the next.") · `h4` case study title.

### Spacing

Base-8 scale: 8 / 12 / 16 / 24 / 32 / 40 / 48 / 56 / 64 / 72 / 80 — expressed fluidly.

Side margin (`section-x`, value in `--section-x` in `globals.css`): **12px below `md` on every page** — home and case studies (header and content use `max-md:px-section-x`). From `md` up: home is fluid `clamp(24px, 6.5vw, 96px)`, case studies keep 24px.

### Components — mirror Figma

Every Figma component that exists in code is **one** shared component with the **Figma name**, built to the Figma spec — never restyled inline at the call site. `className` on these is for layout only (width, flex), never color, type or spacing.

- **`PrimaryAction`** (`primary-action`) — the only primary button. `body3` regular, `pure-black` on `accent-orange`, padding 12/16 → 44px tall, square corners. Hover: 90% opacity. Disabled: `light-gray` fill, `border-dark` text.
- **`TextInput`** (`text-input`) — `body3`, 1px `light-gray` border, no fill, 44px tall (sits flush next to `PrimaryAction`). Focus: border to `off-white` (keeps `accent-orange` to one element). Error: border and text to `error`.
- **`TertiaryAction`** (`tertiary-action`) — `body3` regular `off-white` text link, no underline at rest. Hover: `HoverUnderline`.
- **`HoverUnderline`** — the site's one link hover: 1px `accent-orange` underline growing from the left, 4px below the text, `duration-hover`. Used by every text link (tertiary actions, email, LinkedIn); never re-typed inline.
- **`Tag` / `TagList`** (`pill` / `pills-container`) — caption uppercase, 1px border, padding 4/8; list gap 16px across, 8px between wrapped rows. Home and case studies use the same component.
- **`ContactLinks`** — email + copy-to-clipboard + LinkedIn, `body2` semibold, 32px apart. One component for the home Contact section and the case study sidebar (it owns the copy state).
- **`MobilePopup`** (`mobile-popup`) — see §6.
- **`Tabs`** (`tabs`) — each tab a fixed 100×40 box, `caption` uppercase, 16px apart, centered. Default: regular `pure-black`. Hover: a 2px `pure-black` underline grows from the left (`duration-hover`). Selected: semibold, `accent-orange` text and 2px underline. WAI-ARIA tabs keyboard pattern (←/→, Home/End). When the row is wider than its container (mobile) it scrolls horizontally on its own, scrollbar hidden — the one sanctioned horizontal scroll (see §8).
- **`CssVariablesCode`** — code panel of CSS custom properties: `surface` background, 16px padding, `code` text style; comments `light-gray`, names `off-white`, values `accent-orange`. Columns wrap when narrow. On change, only the values that differ are erased and typed back in, in parallel, over 0.4s; instant with reduced motion.
- **`BrandSwitcher`** — white-label showcase: `Tabs` → `CssVariablesCode` → screens grid (2 columns from `md`, 1 below), all 16px apart. Switching brand: screens drop to a pulsing `border-light` skeleton while the values type in, then the skeleton fades out (0.2s) over the new brand. Every brand's screens stay mounted (stacked, one visible) so switching never waits on the network. Every brand lists its screens in the same order (one screen type per slot), so switching swaps like for like. Screens aren't clickable. Optional `bordered` outlines a brand's screens in `border-light` (wireframes).
- Not yet in code: `min-button` (the copy-email button keeps its current size by decision).

**Themes, not copies.** A component that appears on both the dark home and the light case study takes `theme: 'dark' | 'light'` (`lib/theme.ts`) and maps it to tokens internally (`Tag`: `light-gray` on dark, `pure-black` on light; `ContactLinks`: `off-white` on dark, `pure-black` on light). Never duplicate a component per page to change its colors.

### Assets

- Icons: SVG in `/public/icons/`, using `currentColor`.
- Material Symbols Sharp for lock states only: `lock` / `lock_open_right`.
- Images: WebP in `/public/images/`. Case study assets in `/public/images/case-study/[project-name]/`. Each image's `width`/`height` in the page must match the file's real pixel size, or the layout jumps when it loads.

### Custom cursor — one system, whole site

Devices with a mouse or trackpad only — gated by `useFinePointer()`, the same capability check as every other pointer-dependent behavior. Tablets (even with a trackpad) and phones keep their system pointer. The dot tracks the mouse 1:1 — its position is set directly on every mouse `pointermove`, with no lerp or smoothing.

The system cursor is hidden **only while the custom cursor is drawn**: `CustomCursor` sets `data-custom-cursor` on `<html>` and `globals.css` keys off it, so there is never a moment with no cursor. Before the first mouse move the system cursor shows. On touchscreen laptops a touch or pen input (`pointerType`) hides the dot and hands back to the system cursor until the mouse moves again.

- Default: 8px circle, outline, transparent fill
- Hover clickable: 12px, filled `accent-orange`
- Hover non-clickable: 12px, outline, transparent fill
- Hover an image that opens the `EmbedModal` (`data-cursor="explore"`, set by `CaseImage`): the dot is replaced by an "Explore" box — `body3` regular, `pure-black` text on `accent-orange`, 12px top/bottom and 16px left/right padding, square corners, centered on the pointer. It grows from the dot (scale 0→1, `duration-hover`); on click it shrinks to 90% for 80ms.

On case study pages the outline color adapts to the light background.

The one exception: while `EmbedModal` is open, the native system cursor takes over via `useSystemCursor()` (see 3.3).

---

## 5. Motion

- **Hero entrance** (once on load): tagline lines at 0.3s / 0.7s / 1.1s, pause, photo 1.9s, metadata 2.3s (80ms stagger), Proof indicator 2.7s, nav 3.0s.
- **"complex" hover:** self-correcting typography. Characters substitute one at a time (40–60ms apart) and always resolve back to `complex`. Cooldown 2000ms. No glitch, shake, flash or movement.
- **Photo parallax — desktop only.** Gated by `useFinePointer()` (capability, not width); on touch devices the photo is static, with no scroll or magnetic movement. Two effects: **magnetic** — the image moves opposite the cursor, up to 8px, smoothed (lerp 0.08), and returns to center on leave; **scroll** — the photo moves at 0.25× the scroll, smoothed (lerp 0.06).
- **Proof arrow:** extends downward and shifts to `accent-orange`, then returns. Looping. `transform-origin: top center`.
- **Film grain:** fixed full-page overlay, `pointer-events: none`, opacity **0.055**.
- **Page transition (home ↔ case study):** 1.2s total — 0.5s fade out, 0.3s hold on black, 0.4s fade in with the background transitioning black → off-white simultaneously.
- **Scroll reveals (case study right column):** opacity 0→1, y 8→0, 0.5s easeOut, `useInView` once, 80ms stagger within a section — implemented via the shared `FadeUp` component (see 3.1), never a one-off `motion.div`. The left column never animates on scroll.
- **Protected work unlock:** locked content fades out → container expands → unlocked content fades in → cards stagger in. Lock reverses the sequence.

- **Hover — one duration, everywhere: 200ms**, via the `duration-hover` token (`--duration-hover` in `globals.css`). Every hover transition on the site uses it — buttons, cards, images, links and their underlines, tooltips, the custom cursor. Never write a hover duration by hand (`duration-150`, `duration-[300ms]`…). Hover states only exist on devices that can hover: `future.hoverOnlyWhenSupported` in `tailwind.config.ts` wraps every `hover:` variant in `(hover: hover) and (pointer: fine)`, so a tap or scroll on touch never leaves one stuck on.
- **`MobilePopup`:** enters with the page (`ENTER_TRANSITION`, opacity 0→1 and y 16→0); exits in 0.25s easeIn (opacity →0, y →16).

**Motion rules:** no cursor trails, no bounce or spring physics, no parallax beyond what's listed, no animation not specified here.

---

## 6. Page structure

### Home (`app/page.tsx`)
Hero → Work → About → Contact. No nav links and no footer — by decision, do not add them.

Work section order: Serveo row → `ProtectedWork` → protected case study cards (conditional) → About.

`ProtectedWork` lives **in the home page**, not on a route. A `/protected-work` route was created once by mistake and deleted — do not recreate it.

It owns **only** the lock/unlock UI. Protected case study cards are **not** nested inside it; they render as siblings in the home page, conditionally, based on the sessionStorage grant. Those cards have no background and no border.

The "Lock Access" button is **primary** (`accent-orange` fill, same as Unlock) — it's the only action available in that state.

### Case study (`app/case-study/[name]/page.tsx`)
12-column grid. Fixed left column (4/12): breadcrumb 24px above the title, then title, one line of industry with the year in parentheses (`Travel · Car Rental · B2C (2025)`), a `Role:` label followed by the pills in the same wrapping row, overview, tools, contact anchored at the bottom. **The left column never scrolls as a whole.** When the screen is too short, only the Overview paragraphs scroll, inside `ScrollFade`: the cut fades out (40px mask, bottom while there's more below, top once scrolled), scrollbar hidden; title, meta, roles, the "Overview" heading, Tools and contact always stay in view. Never fix a short screen with smaller type or tighter spacing. Worst supported screen: a 1366×768 laptop — about 1366×650 of real page height once browser and OS chrome are subtracted. `npm run check:fit` (site running) measures every case study in `lib/caseStudies.ts` there: it fails if even the non-scrolling part doesn't fit, and reports how much Overview stays visible; run it whenever case study copy changes. The header height lives once in `--case-study-header-height` (`globals.css`). Scrollable right column (8/12): images with Figma-style comments; selected images open a FigJam embed in the shared `EmbedModal`.

Current case studies:
- **Serveo** — public
- **rental-modernization** — protected, and the reference pattern for everything new
- **rental-modernization-2** — protected, second chapter of the same car-rental project ("Making every step easier")
- **every-brand** — protected, white-label wealth program ("One platform, every brand"); its right column is built around `BrandSwitcher`
- **dairy-farm** — protected, farm management landing page redesign ("A better starting point for the day")

**`MobilePopup`** — mounted by `CaseStudyPageShell`, so every case study gets it. Below `md` only (`md:hidden`). Floating box 8px from the screen sides and 32px from the bottom: `pure-black`, padding 8, `shadow-comment`; title `body1` bold and text `body3`, both `off-white`; full-width `PrimaryAction` "Got it!". Shown every time a case study opens; closes on "Got it!" or the user's first scroll (it ignores the shell's own scroll reset). Copy in `docs/CONTENT.md`.

---

## 7. Known pitfalls — do not reintroduce

- **`behavior: 'auto'` in `scrollTo` is NOT instant.** It defers to the element's CSS `scroll-behavior`. Since `globals.css` sets `html { scroll-behavior: smooth }`, `'auto'` turns any corrective scroll into a ~750ms animation. **Every programmatic scroll reset must use `behavior: 'instant'`.**
- **Verify every navigation change at BOTH a desktop width and a narrow/mobile width before calling it done.** Above the `md` breakpoint the scroll container is `main` (`overflow-y-scroll`), so a broken `window.scrollTo` is invisible. Below it, the window itself scrolls and the bug appears.
- **Hero glow gradient math.** `radial-gradient(ellipse …)` defaults to `farthest-corner`, which puts the box edge at ≈70.7% of the gradient scale. A `transparent 70%` stop lands 0.7 points short — desktop rounds the residual alpha to zero, iOS Safari doesn't, producing a hard orange line. The glow now uses an outer clipped wrapper at the original footprint plus an inner element at 140% with the transparent stop at 50% (same physical radius, ~20 points of buffer). Never restore the near-miss values, and never rely on an engine clipping `filter: blur` correctly.
- **Millisecond delays to wait for layout.** Always observe actual state.
- **Removing `{ scroll: false }`** to fix a scroll bug.
- **Copying the case study shell** into a new page instead of consuming it.
- **Reading `protectedWorkAccess` directly** instead of via `hasValidAccess()`.
- **Hardcoded hex values** anywhere in prompts or code. The one exception is hex shown *as content* — a brand's colors printed in a `CssVariablesCode` panel are text, not styling.
- **Inventing sizes.** A type size, a component height or a duration that isn't in Figma or in this file. The type scale and the primary button once shipped with invented fluid values that drifted from Figma.
- **Editing `tailwind.config.ts` and judging the result on the running dev server.** Tailwind caches the config; the change only shows after the dev server restarts. `globals.css` changes do hot-reload.

---

## 8. Quality bar

- WCAG 2.1 AA contrast maintained throughout
- No lorem ipsum anywhere
- No horizontal scroll at any viewport — the page never scrolls sideways. The only exception is a `Tabs` row scrolling inside its own container on mobile.
- `accent-orange` never appears twice in one viewport
- Zero border-radius on structural elements
- Components live in `components/ui/`, `components/sections/`, `components/layouts/`, `components/providers/`

---

## 9. Roadmap

**Next:** language toggle (ENG/ESP) per case study — see `docs/CONTENT.md` for scope and data shape. Translations in progress.

**Deferred:** server-side `middleware.ts` for URL-level protection · "More work" cross-linking between case studies · Figma comment bubbles following the cursor over images · SEO and meta tags · mobile audit · performance audit · 4–6 additional protected case studies.