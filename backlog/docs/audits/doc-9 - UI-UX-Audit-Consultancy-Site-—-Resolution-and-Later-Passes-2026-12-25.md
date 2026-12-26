---
id: doc-9
title: 'UI/UX Audit: Consultancy Site — Resolution and Later Passes (2026-12-25)'
type: other
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:30'
tags:
  - audit
  - ui-ux
  - history
---
# UI/UX Audit: Consultancy Site — Resolution and Later Passes (2026-12-25)

Original findings and priority issues are in `doc-8` (UI/UX Audit: Consultancy Site — Findings; `backlog doc view doc-8`).

## Resolution pass (2026-12-25)

- **Design system:** `PRODUCT.md` and `DESIGN.md` added. Warm stone/rust theme
  in `src/config/theme.json`, IBM Plex Sans Variable + Source Serif 4 Variable,
  generated theme refreshed with `node scripts/themeGenerator.js`.
- **Accessibility:** skip link, single focus-visible ring, keyboard-operable
  mobile menu with Escape, accessible search dialog (focus trap, restore,
  arrows, lazy index), labeled theme/search controls, 44px targets, form error
  summary and inline errors with `aria-invalid`.
- **Content and conversion:** buyer-focused home hero, `9 -> 0` public demo
  evidence card, one CTA wording (`Discuss a project` / `Projekt besprechen`),
  editorial sections and courses/topics pages in EN and DE.
- **Article reading:** prose measure, wrapped Markdown tables, lazy below-fold
  images, Mermaid imported on view, lazy search index (`SearchModal` JS
  642 KiB to 61 KiB raw).
- **System:** generated covers, OG images, and avatars unified to the warm
  palette; no violet/indigo remains.
- **Verification:** `pnpm check` reports 0 errors, 0 warnings, 0 hints.
  Production build emits 72 pages, 72 Markdown files, `llms.txt`,
  `llms-full.txt`, and 72 search entries. Taste `copy-lint` reports 0 FAIL and
  0 WARN on home, consulting, projects, expertise, contact, and `/de`.
- **Still open:** pricing, Impressum data, AI placement, and booking link need
  owner input. Local Java toolchain is unavailable for roadmap lab code.

## Responsive, SEO, and AEO pass (2026-12-25)

Deep browser pass across 28 EN/DE routes at 320, 390, 768, 1024, and 1440px
(140 page/viewport cases) found and fixed:

- **Mobile header wrapped at 320-390px.** Brand, utilities, and menu toggle
  needed two rows. Under 640px the header now shows brand, theme switch, and
  menu toggle on one row; Search and language switch moved into the mobile
  menu, while 640px and wider keeps the full utility row. The 1024px header
  stays on one row with the 5-link nav. Brand text now centers with the utility
  icons, and the open/close menu icons use clean 24px stroke SVGs.
- **Astroplate navbar restored:** one solid 76px header at every width, with
  brand left; search icon and divider; pill theme switch; and hamburger
  rightmost down to 320px. Language switch lives in the mobile menu below
  `lg` and in the utility row at `lg+`; the header CTA is outline at `xl+`.
  The earlier `md:order-2` tie moved the hamburger next to the brand at
  768px wide; fixed with `order-3`.
- **German long words overflowed headings and grids** at 320-390px
  (`Softwarearchitektur`, `Datenschutzerklärung`, `Praktische
  Engineering-Unterstützung`). Headings now hyphenate and break long words;
  body text wraps long tokens; the editorial grid uses `minmax(0, 1fr)`.
- **Tap targets:** breadcrumb links, mobile nav links, topic pills, topic
  titles, and the About nav link now meet 44px minimums; breadcrumbs wrap.
- **Article measure and inline code:** `.article-prose` was still taking
  `max-w-none` from `.content`; the 58ch override now wins. Inline code color
  in light mode was near-white on white; it now uses the light-mode text token.
- **Impeccable findings:** focus ring no longer fades in; heading scale fixed;
  expertise scope note capped to readable measure and heading spacing fixed.
- **SEO/AEO:** pagination pages now get unique titles and descriptions; long
  meta descriptions on home, about, consulting, expertise, courses, topics, and
  categories were trimmed to roughly 160 characters in EN and DE.
- **Verification:** SEO static audit across 154 built HTML files reports 0
  issues (titles, descriptions, canonicals, OG/Twitter, hreflang, JSON-LD, H1).
  Live sitemap has 72 URLs; all 72 return 200. Slash URLs redirect 307 to
  no-slash. Canonical, hreflang, OG/Twitter, JSON-LD, 404 noindex, robots,
  sitemap, RSS, llms.txt/llms-full, `.md` negotiation, search API, AI catalog,
  API catalog, agent skills index, and all 36 Markdown links in `llms.txt`
  return 200. Final responsive audit: 140 cases, 0 overflow, 0 header wrap,
  0 undersized targets, 0 small-text or metadata flags. The only remaining
  flags are oversized vector cover reports from SVG intrinsic widths.
  Impeccable `detect` on home, consulting, projects, expertise, contact, and
  article at 1440 and 390 reports 0 hard findings after the final pass.
  Taste `copy-lint` reports 0 FAIL and 2 WARN (stat strip on consulting EN/DE).

## Skills re-audit and device-width pass (2026-12-25)

Rechecked built pages against UI/UX Pro Max UX rules, Impeccable `detect`,
Taste `consistency` quick, and browser measurements and screenshots in light
and dark mode at phone, tablet, laptop, desktop, and ultrawide widths.

### Fixed in this pass

- **Container gutters and max width.** `tailwind-bootstrap-grid` emits an
  unlayered `.container` that overrode the components-layer rule. Result:
  12px gutters at every width and breakpoint max-widths of 640/768/1024/1280/
  1536px. Impeccable flagged body text bleeding to the viewport edge at 768
  and 1024. One unlayered container rule in `main.css` now sets gutters of
  12px under 360px, 16px default, 24px from 640px, 32px from 1024px, with a
  1320px cap.
- **Mobile heading hierarchy.** Mobile H1 (40px) sat above H2 (35.8px), and
  article H1 (36px) sat above H2 (35.8px). Mobile scale is now H2 30px, H3
  23px, H4 20px, H5 18px, H6 16px, including article prose headings. Desktop
  scale is unchanged.
- **Header controls.** Nav-link gap at 1024-1152px and utility gap at 1280px
  raised from 4px to 8px. Language switch stays in the bar from 640px up and
  in the menu below 640px. Header stays one 76px row from 320 to 1440px.
- **Short landscape menu.** Mobile menu scrolls on short viewports with
  `max-height: calc(100dvh - var(--header-height) - 1rem)` and `overflow-y:
  auto`. At 640x360 the last link is reachable by scrolling the menu.
- **Long German words.** Home problem lists use one column below `lg` and
  `min-w-0`; headings use `overflow-wrap: anywhere`; German topic cards use
  inline-block title links. Cleared 768-900px list overflow and 320/1024px
  topic heading spill.
- **Touch targets and spacing.** Footer links and tag pills have `min-w-11`;
  links, buttons, and summaries use `touch-action: manipulation`.
- **Inline code.** Tailwind Typography's backtick pseudo-elements are removed.
- **Heading order.** `BlogCard` takes a `headingLevel`: listing pages use
  `h2`; cards under an existing section `h2` use `h3`. All built pages have
  zero skipped heading levels.
- **Text measure.** Blog index intro capped at `max-w-2xl`; consulting limits
  text capped at `max-w-[60ch]`.

### Verification

- `pnpm check`: 0 errors, 0 warnings, 0 hints. Production build: 72 pages.
- Browser audit across 14 widths (320-1920) and 14 key EN/DE routes (196
  page/viewport cases): no page overflow, header wrap or overlap, undersized
  targets, under-8px header gaps, clipped text, broken images, or small body
  text. The related-posts Bootstrap row keeps its 12px negative gutter; it
  does not widen the page.
- Impeccable `detect` at 320, 390, 768, 1024, and 1440 on home, consulting,
  projects, expertise, contact, and the CycloneDX article: 0 hard findings
  after the container fix. Extended passes on blog, German pages, topics,
  courses, and the migration article found two hard findings on `/blog`
  (skipped heading, long intro line); both were fixed and static heading-order
  checks report 0 skips. The final 12-page re-run timed out at 600s before
  finishing every page/viewport combination.
- Search modal checked at 320, 390, and 1024: lazy index, 15 results, arrow
  selection, body scroll lock, focus restore.

### Remaining advisory findings

- Taste strict house rules still flag the text-led consultancy design:
  `no-visual`, `text-only`, `button-styles`, `off-grid`, `nav-family`,
  `section-gaps`, and `fold-cut`. These need real project/product imagery or
  a broader redesign, not a bug fix; no stock or invented visuals were added.
- The home proof card can peek below the fold at 390x844. It is kept as the
  evidence cue after the hero CTA.
- Pricing, Impressum data, AI placement, and booking link still need owner
  input.
