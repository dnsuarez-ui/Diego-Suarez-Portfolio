// Checks every case study's left column at the worst supported screen. The
// column is fixed; when it's short, only the Overview paragraphs scroll
// (ScrollFade) — everything else must stay in view (CLAUDE.md §6). Fails if
// even the rest doesn't fit; otherwise reports how much Overview stays visible.
//
// Usage: npm run check:fit           (needs the site running, default :3000)
//        BASE_URL=http://localhost:3001 npm run check:fit

import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'

/**
 * Worst supported screen (CLAUDE.md §6): a 1366×768 laptop, minus the
 * browser and OS chrome — about 650px of real page height.
 */
const MIN_VIEWPORT = { width: 1366, height: 650 }
const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'

// Case studies come from the same list the site uses, so new ones are checked
// without touching this script.
const source = readFileSync(new URL('../lib/caseStudies.ts', import.meta.url), 'utf8')
const slugs = [...source.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1])

const browser = await chromium.launch()
let failures = 0

for (const slug of slugs) {
  const context = await browser.newContext({ viewport: MIN_VIEWPORT })
  // Protected case studies redirect without a grant; this check only needs
  // the layout, so it writes a placeholder grant into its own browser.
  await context.addInitScript(() => {
    sessionStorage.setItem('protectedWorkAccess', JSON.stringify({ token: 'fit-check', timestamp: Date.now() }))
  })
  const page = await context.newPage()
  await page.goto(`${BASE_URL}/case-study/${slug}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('aside h1')

  const { over, overviewVisible, overviewHidden } = await page.evaluate(() => {
    const aside = document.querySelector('aside')
    const overview = aside.querySelector('.scroll-fade')
    return {
      over: aside.scrollHeight - aside.clientHeight,
      overviewVisible: overview.clientHeight,
      overviewHidden: overview.scrollHeight - overview.clientHeight,
    }
  })
  const size = `${MIN_VIEWPORT.width}×${MIN_VIEWPORT.height}`
  if (over > 0) {
    failures += 1
    console.log(`✗ ${slug}: ${over}px too tall at ${size} even with the Overview scrolling — shorten the title or roles`)
  } else if (overviewHidden > 0) {
    console.log(`✓ ${slug}: fits at ${size}; Overview scrolls (${overviewVisible}px visible, ${overviewHidden}px below)`)
  } else {
    console.log(`✓ ${slug}: fits at ${size} with no scroll`)
  }
  await context.close()
}

await browser.close()
process.exit(failures > 0 ? 1 : 0)
