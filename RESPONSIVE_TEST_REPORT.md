# Responsive Test Report — Nano Shield one-page homepage

- **Date:** 2026-12-03 · **Build:** production (`npm run build && npm start`) · **URL tested:** `/`
- **Browser:** headless Chromium (Puppeteer). Phones/tablets emulated with touch (and mobile mode below 768 px).
- **How to reproduce:** `CHROME_PATH=/path/to/chrome npm run test:responsive -- http://localhost:3000`
  (script: `tests/browser/responsive.mjs`; screenshots for every viewport are written to `.data/responsive/`).

## What is checked at every viewport

1. No horizontal page overflow, and no visible element extending past the viewport.
2. Announcement bar stays on one line, text not clipped.
3. Header is 72 px; desktop navigation only at ≥ 1280 px, menu button below; no overlapping header controls; the full-screen menu opens, fits, scrolls if needed and closes with Escape.
4. Hero headline not clipped; CTAs inside the viewport, not overlapping, and **“Get a free quote” above the fold**.
5. Before/after slider keeps an exact 3:2 frame (no distortion), both images fill it, the handle (≥ 48 px) stays inside, labels not clipped.
6. About, Services, Process, Coverage and Contact: no element outside the viewport and no text overflowing its box.
7. Floating WhatsApp button: swept over the **whole page** in half-viewport steps — whenever it is visible it must not cover any link, button, field, tab or slider; hidden while a form field is focused, over the contact section/form and over the footer.
8. Every visible interactive element ≥ 24 × 24 CSS px (WCAG 2.2 target size; inline text links exempt).

## Results by viewport

| Viewport | Result | Hero height | Layout at this breakpoint |
|---|---|---|---|
| 320×640 | ✅ Pass | 873px | Smallest phone. Announcement: short line. Header: logo + menu (WhatsApp moves to menu/hero/floating). Hero eyebrow in two deliberate lines; CTAs full-width, stacked, above the fold; description below them. Tabs scroll horizontally. Services as image-led accordion. Process vertical with left line. |
| 360×740 | ✅ Pass | 879px | As 320; header gains the round WhatsApp button. |
| 375×667 | ✅ Pass | 882px | As 360 (iPhone SE/mini height 667 — CTAs still above the fold). |
| 390×844 | ✅ Pass | 818px | As 360. Accordion thumbnails 80×64. |
| 414×896 | ✅ Pass | 860px | As 360; hero CTAs switch to a side-by-side row from 420 px. |
| 430×932 | ✅ Pass | 896px | Hero CTAs side by side; otherwise phone layout. |
| 600×960 | ✅ Pass | 924px | Large phone / small tablet: announcement compact with cities; hero eyebrow on one line; accordion thumbnails 112×80; About points in 2 columns; Why-choose rows in 3 columns. |
| 768×1024 | ✅ Pass | 984px | Tablet portrait: header shows “Get a free quote”; hero gradient switches left→right; process becomes a compact 5-column row with a horizontal line; Why-choose image appears. |
| 820×1180 | ✅ Pass | 1140px | As 768 (iPad Air portrait). |
| 1024×768 | ✅ Pass | 743px | Tablet landscape / small laptop: two-column editorial layouts (About, Services index + detail panel, Before/After 8+4, Coverage map + list, Contact 5+7). Navigation still in full-screen menu. |
| 1280×800 | ✅ Pass | 760px | Desktop: full anchor navigation (scroll-spy) in the header; menu button hidden. |
| 1366×768 | ✅ Pass | 750px | Common laptop (768 tall): “short screen” rhythm — hero headline capped by viewport height so both CTAs stay above the fold. |
| 1440×900 | ✅ Pass | 1017px | Desktop: larger type scale; sticky service panel and map. |
| 1600×900 | ✅ Pass | 989px | As 1440, container at its 88 rem maximum. |
| 1920×1080 | ✅ Pass | 1040px | Full HD: hero headline at its 6 rem maximum. |
| 2560×1440 | ✅ Pass | 1395px | QHD/4K-class: rem system scales to 112.5 % and the container widens to 100 rem so the layout fills the screen instead of floating. |

## Interaction tests

| | Test | Detail |
|---|---|---|
| ✅ | keyboard (←, End, Home) | `50→46→100→0` |
| ✅ | mouse drag to 20% | `valuenow=20` |
| ✅ | tab arrow-key navigation | `Mattress//_next/image?url=%2Fimages%2Fba%2Fmattress-after.jpg&w=1920&q=75` |
| ✅ | service CTA scrolls to form and preselects service | `{"service":"carpet-cleaning","hash":"#quote","quoteTop":76}` |
| ✅ | nav anchors land below the 72px header and update aria-current | `about:76:/#about services:76:/#services before-after:76:/#before-after process:76:/#process coverage:76:/#coverage conta` |
| ✅ | touch tap moves divider (390px) | `valuenow=75` |

Console / page errors during the whole run: **none**.

## Other automated suites (same build)

| Suite | Result |
|---|---|
| `npm run typecheck` | ✅ clean |
| `npm test` (unit) | ✅ 13 / 13 |
| `npm run seo:audit` | ✅ 24 sitemap URLs, 8 OG images, all schema types |
| `npm run test:integration` (with `EXPECT_RECIPIENTS`) | ✅ 9 / 9 — notification e-mail verified at both info@ and the secondary address (local SMTP catcher) |
| `npm run test:browser` (smoke) | ✅ 13 / 13 — incl. 308 redirects `/contact`, `/about`, `/get-a-quote` → homepage anchors |
| `npm run test:consent` (GA4 test build) | ✅ 26 / 26 |

## Issues found during testing and fixed

| Issue | Fix |
|---|---|
| Floating WhatsApp covered accordion rows / links on phones and the process-section CTA on 1440–1600 px | Collision avoidance: the button samples what is underneath it and fades out (no pointer events) while any control is there; inline WhatsApp CTA rows marked `data-hide-floating`; observers re-bind on client navigation |
| Quote form landed 172 px below the header (scroll-margin added to the global scroll-padding) | Removed duplicate `scroll-mt`; every anchor now lands at 76 px |
| Announcement text clipped at 768 px | Compact tablet variant (short label + cities); full statement from 1024 px |
| Orphaned “\|” separator when the hero eyebrow wrapped on phones | Deliberate two-line arrangement below 640 px |
| Hero CTAs below the fold on 320–375 px phones and on 1366×768 laptops | Phones: CTAs directly under the sub-headline, description after; short desktop screens: headline capped by viewport height, tighter padding |
| FAQ links and consent checkbox below 24 px | Links 44 px tall, checkbox 24 px |
| 4 px overflow from the services chevron animation | Removed the translate |
| Layout looked small on 2560 px | Rem system 112.5 % and wider container at ≥ 2200 px |
| Large faint flag in the coverage background read as a rendering glitch | Replaced with a small, crisp flag next to the section label |

## Remaining issues / limitations (honest list)

- **Engines:** only Chromium was automated. Safari (iOS/macOS) and Firefox were not available in this environment — check the live site once on a real iPhone (safe-area insets, `100svh` hero, date picker) and in Firefox before launch.
- **Lighthouse / PageSpeed / real-device Core Web Vitals** were not measured here (no external network). Run PageSpeed Insights after deployment; images are served as AVIF/WebP with responsive sizes and only the hero image is preloaded.
- **Below 360 px** the header shows only the logo and menu button; WhatsApp is still one tap away (menu, hero link, floating button).
- **Floating button behaviour is intentionally conservative:** on phones it stays hidden while the services accordion rows pass underneath it, because those rows are tappable. The header WhatsApp button stays visible from 360 px upwards.
- **Before/after images are illustrative demonstrations** (labelled on the page), not customer results — replace with genuine, consented project photos when available.
