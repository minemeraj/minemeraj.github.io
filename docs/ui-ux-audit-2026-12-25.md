# UI/UX Audit: Consultancy Site

Date: 2026-12-25
Target: live site `https://shahriarrobbani.com`
Pages reviewed: `/`, `/consulting`, `/expertise`, `/projects`, `/blog`,
`/blog/spring-boot-4-migration-checklist`, `/contact`.
Viewports: 1440x900, 1024x768, 768x1024, 390x844, 320x700. Dark default and
light-mode spot check.

## Skills applied

- **UI/UX Pro Max**: priority checklist, UX guideline searches
  (`keyboard focus mobile menu`, `form error summary validation`,
  `touch target size spacing`), and a design-system search for a developer
  consultancy. The design-system search returned a docs/FAQ landing pattern,
  dark OLED tokens, and JetBrains Mono/IBM Plex Sans. That pattern was not
  applied literally because this is a consultancy home and service site, not a
  documentation portal. The priority rules were applied.
- **Taste Skill 2.5.1**: `consistency.mjs`, `copy-lint.mjs`, `perf.mjs`,
  `shoot.mjs`, and the house rules in `SKILL.md`, `layout-v4.md`, `system.md`,
  `copy.md`, and `copy-voice.md`.
- **Impeccable 4.12.1**: `detect --json` on several pages and viewports,
  plus the `audit`, `critique-rubric`, and `craft-floor` references.

Limits:

- This was not a full dual-agent Impeccable critique. It is a single-context
  audit using the three skill rubrics and their scripts.
- The repo has no `PRODUCT.md` or `DESIGN.md` for Impeccable to load. That is
  itself a finding: there is no durable written product or design contract.
- Lighthouse was unavailable in the browser tool. Performance evidence comes
  from Taste `perf.mjs` (single run, CPU-rendered) and page timing checks.
- Taste `consistency.mjs` is intentionally strict and house-specific. The
  86 FAIL / 43 WARN count is useful as a structural signal, not a universal
  WCAG score. Some rules, such as one full section per screen, do not need to
  be followed literally on a text-led consultancy site.
- No physical device testing. Responsive evidence is from emulated viewports
  and Chrome-based scripts.

## Verdict

**Audit score: 11/20, Acceptable. Significant work needed.**

The site is fast, honest, readable in structure, and technically credible. The
strongest page is `/projects`, where real evidence, dates, commands, live
demo, source, and limits are visible.

The main weakness is **design specificity and conversion**. The site reads like
a good documentation template with content placed into it, not like a
consultancy brand built around proof and a clear buying decision. Accessibility
basics are partly solid, but keyboard navigation, focus, touch targets, and the
article reading layout need work.

| Dimension | Score | Key finding |
|---|---:|---|
| Accessibility | 2/4 | Mobile menu toggle is not keyboard operable; no skip link; faint or missing focus rings; search modal lacks dialog semantics and has duplicate event listeners |
| Performance | 2/4 | Home is light, but article pages parse 1.33 MiB of JS due to Mermaid; below-fold images are not lazy; search bundle loads on every page |
| Theming | 3/4 | Dark/light tokens work, but no active nav styling, weak interaction states, and article covers introduce unrelated colors including violet |
| Responsive | 2/4 | No horizontal overflow found, but many mobile targets are under 44px, article gutters collapse to 10px, and 1024 logo wraps to two lines |
| Implementation Integrity | 2/4 | Coherent content system, but repeated eyebrow labels, rounded cards, gradient page headers, and generic gradient covers create template feel |

## Strict tool evidence

Taste `consistency.mjs` on the home page at 1440 and 390:

- 86 FAIL, 43 WARN.
- Main clusters: hero does not fill first screen, sections are not one or two
  screens, text-only sections and 3 text-only cards, multiple button styles,
  copy headline/fact/heading checks, focus rings, tap sizes, container edge
  mismatches, footer alignment.

Impeccable `detect` findings:

| Page / viewport | Findings | Main issues |
|---|---:|---|
| Home 1440 | 9 | 4 kicker-above-heading, 3 stragglers, 1 long line, 1 unbalanced heading |
| Home 390 | 13 | 8 body-text viewport-edge items, 4 kickers, 1 unbalanced heading |
| Consulting 1440 | 4 | kicker, long lines, unbalanced H1 |
| Projects 1440 | 3 | nested cards, long disclaimer line, straggler |
| Article 1440 | 24 | 20 long-line checks, side-tab TL;DR, kicker above author heading |
| Article 390 | 70 | 33 body-text viewport-edge items, 26 tiny-text tables, 6 unbalanced headings, side-tab, stragglers |
| Article 320 | 75 | same pattern |
| Contact 390 | 3 | body text at viewport edge, 11.2px privacy note |

Taste `copy-lint.mjs` across home, consulting, projects, expertise, and contact:
0 FAIL, 1 WARN. The copy is not slop-word heavy. The problem is not AI-slop
vocabulary. It is specificity, hierarchy, and selling the service.

Taste `perf.mjs`, single run, CPU-rendered:

- Home: 398 KiB total, 267 KiB gzip JS / 865 KiB parsed across 8 files.
  FCP 384ms, LCP 428ms, CLS 0.003 at 1440. 0 FAIL, 8 WARN.
- Article: 600 KiB total, 486 KiB gzip JS / 1,335 KiB parsed across 74 files.
  FCP 516ms, LCP 600ms, CLS 0 at 1440. 6 FAIL, 2 WARN.
- Article at 390: 87 requests, 1 long task of 144ms, 94ms blocking time.
- Below-fold SVG covers and the avatar are not lazy and are up to 2.2x larger
  than their display size.

## What works

- Static Astro output is fast. Home page total transfer is small, DOM is light,
  layout shift is near zero, and there are no broken requests.
- Semantic basics are mostly good: one H1 per page, logical heading order in
  articles, image alt text present, link and button names present, visible form
  labels, dark/light tokens, and `lang` metadata.
- The project section is concrete and credible. The 9-to-0 OSV demonstration,
  date, isolated-scope note, live demo, and source link are exactly the kind of
  evidence a consultancy site needs more of.
- Article content is deep and honest. TL;DR, tables, Mermaid, FAQs, limits, and
  references give the site a real technical moat.
- The dark/light themes are coherent. Contrast held up in the automated checks
  that ran, and the light theme spot check was readable.
- Copy avoids hype and fake claims. That is a strong base to sharpen.

## Priority issues

### P1-1: Homepage and consulting hero do not sell a consultancy decision

Location: `src/layouts/pages/HomePage.astro:44-87`,
`src/data/siteContent.ts:40-46`, `src/layouts/pages/ConsultingPage.astro:51-64`,
`src/layouts/partials/PageHeader.astro:15-29`.

The home H1 is the person's name, the main claims are abstract, and the first
screen has four actions: View My Work, Explore Consulting, Read My Articles, and
Copy as Markdown. It has no hard fact, no buyer, no proof, and no single primary
action. The hero ends at 621px on a 900px screen and 578px on 844px mobile, so
the next section shows in the first viewport.

Taste checks failed `copy-headline`, `copy-fact`, `copy-actions`, `hero-screen`,
and `hero-fill` here. The primary action should be the consultancy
conversation, not "View My Work". "Copy as Markdown" is an agent feature and
should not compete with the main conversion action.

Fix direction:

- Make the H1 name the service and buyer, for example the category plus Java and
  Spring Boot teams. Keep the name in the header and title.
- Use one primary CTA consistently: the same wording in nav, hero, closing, and
  consulting page. "Discuss a project" or "Start a project conversation".
- Move View My Work, articles, and Markdown utility to lower emphasis.
- Put one verified fact on the first screen. The public CRA demo already has
  one: a recorded 9-to-0 OSV remediation result in an isolated Log4j test.
- Let the hero fill the first screen or deliberately end at a clear fold.
- Remove the "Independent Software Engineering..." eyebrow above the H1.

### P1-2: Keyboard users cannot reliably navigate the mobile menu or search

Location: `src/layouts/partials/Header.astro:50-65`,
`src/styles/safe.css:1-12`, `src/layouts/Base.astro:305-318`,
`src/layouts/helpers/SearchModal.tsx:60-134`, `src/styles/buttons.css`.

The mobile navigation uses a hidden checkbox and a `<label>` to show the menu.
The checkbox is `display:none`, the label is not focusable, and there is no
`aria-expanded` or `aria-controls`. Keyboard users on mobile cannot open the
menu.

There is no skip link before the header, even though `<main id="main-content">`
exists. Focus rings are missing on most links and buttons; Taste measured focus
contrast on nav links between 1.12:1 and 2.43:1 against the 3:1 target. Only
Copy as Markdown defines its own focus ring.

The search modal has no `role="dialog"`, `aria-modal`, focus trap, or focus
restore. Its close control is a clickable SVG, not a button. Its `useEffect`
adds a new document `keydown` listener and trigger listeners on every search
string change and never removes them, so handlers accumulate while typing.

Fix direction:

- Replace the checkbox/label menu with a `<button>` carrying
  `aria-expanded`, `aria-controls`, and keyboard support. Use a real full-screen
  mobile navigation panel.
- Add a visible "Skip to content" link as the first tab stop.
- Define one global `:focus-visible` ring with at least 3:1 contrast on light
  and dark surfaces. Apply it to nav links, buttons, inputs, footer links, and
  cards.
- Move search into a native `<dialog>` or a managed modal with focus trap,
  Escape close, focus restore, button-based close/clear controls, and one
  cleanup-safe keydown listener.

### P1-3: Mobile touch targets and article spacing are below comfortable use

Location: `src/layouts/components/CopyMarkdown.astro:19-64`,
`src/layouts/partials/Footer.astro:26-39`,
`src/layouts/components/BlogCard.astro:36-55`,
`src/layouts/PostSingle.astro:48-63`, `src/styles/components.css:150-171`.

Taste checks at 390 found:

- Copy as Markdown: 134x29px and 30x29px targets, touching each other.
- Article tag links: 144x24px.
- Header theme and language controls: 33x16px and 58x16px hit areas.
- Footer links and social icon: 43x24px and 29x29px.
- Hero and section buttons: 41px tall.
- Mobile article body text sits 10px from the viewport edge on 33 paragraphs.
- Article tables render at 11.2px on mobile and desktop checks.
- The contact privacy note is 11.2px on mobile.

Fix direction:

- Make all non-inline interactive targets at least 44x44px on mobile with at
  least 8px between adjacent targets. Copy Markdown should be 44px tall or moved
  out of mobile hero/header prominence.
- Restore the site's 24px mobile gutter on article pages. Keep prose at 16px
  with a 36-40px effective margin, not 10px.
- Make tables 14px or larger minimum. On phones, use a horizontally scrollable
  table wrapper or stacked rows. Do not shrink table text to 11.2px.
- Raise the privacy note to 14px and align it with the form column.

### P1-4: Article reading layout is too wide on desktop and too small in hierarchy

Location: `src/layouts/PostSingle.astro:48-63, 109`,
`src/styles/components.css:150-171`.

The article is placed in `lg:col-10` with no inner prose max-width. Impeccable
detected 20 paragraphs at roughly 145-152 characters per line at 1440. The
target is about 65-75ch. The article H1 also uses the `.h2` class, so the page
title has the same visual scale as section headings.

Fix direction:

- Constrain prose to about 68-75ch (roughly 720-800px) while allowing wide
  tables, code, and diagrams to use a wider measure or controlled horizontal
  scroll.
- Give the article H1 a distinct editorial scale above H2s, but below the
  homepage display size.
- Increase paragraph line-height slightly if needed after narrowing.
- Keep the TL;DR callout visually distinct without a one-sided border; use a
  full border or tint. Impeccable flags the current left bar as `side-tab`.

### P1-5: The visual system reads as a template, not an authored consultancy

Location: `src/layouts/pages/HomePage.astro:90-116`,
`src/layouts/partials/PageHeader.astro:15-29`,
`src/layouts/pages/ConsultingPage.astro:112-141`,
`src/layouts/pages/ProjectsPage.astro:79-145`,
`scripts/generateTutorialCovers.mjs`, `public/images/tutorial-*.svg`.

Recurring patterns:

- Every section and most cards have an uppercase letter-spaced eyebrow. Home
  has five including the hero line; Impeccable counted four around section
  headings. Articles add "Written by" above the author heading. Impeccable's
  craft floor explicitly bans kickers above headings. Taste failed the same
  pattern.
- Every inner page uses the same large rounded gradient header panel with
  centered title, breadcrumb, and Copy as Markdown.
- Home has three same-size text-only cards with no visual, icon, artifact, or
  proof. Impeccable flagged both `card-visual` and `no-visual` across sections.
- `/projects` nests a project card, two stat cards, a component card, and a
  disclaimer card inside the outer card. Impeccable flags `nested-cards`.
- The UI is monochrome, but article covers use unrelated gradients: violet
  `#6d28d9`/`#a78bfa` for LLM, indigo `#4338ca`/`#818cf8` for OpenRewrite,
  blue, teal, green, and orange elsewhere. Taste bans violet in the page's own
  design. UI/UX Pro Max asks for one accent system, not arbitrary cover colors.
- The old template font pairing, Heebo and Signika, has no clear editorial or
  technical point of view. It is readable, but not distinctive.

Fix direction:

- Remove kickers. Let headings carry their own weight and use spacing plus
  short standfirsts instead.
- Replace the gradient page-header panel with a consistent editorial page intro:
  left-aligned H1, one-line promise, optional breadcrumb, no utility clutter.
- Replace the three text-only expertise cards with an editorial list or
  proof-backed capabilities: a concrete artifact, an outcome, or a short case
  excerpt for each.
- Unflatten `/projects`: one strong project story, stats as open typographic
  rows rather than cards inside cards, disclaimer as a quiet note.
- Choose one cover system. Either monochrome editorial covers with one accent,
  or real product screenshots and artifact crops. Remove violet and indigo.
- Re-evaluate type pairing. UI/UX Pro Max's developer-doc suggestion is
  JetBrains Mono/IBM Plex Sans; for a consultancy, test an editorial technical
  pairing instead of applying that result blindly. The key is a clear display
  voice, readable body, and mono only for code or measurements.

### P2-1: Navigation has too many peers and no active state

Location: `src/layouts/partials/Header.astro:43-179`,
`src/styles/navigation.css`, `src/i18n/ui.ts`.

Desktop shows 7 top-level links: Home, About, Expertise, Projects, Articles,
Consulting, Contact, plus search, language, theme, and CTA. UI/UX Pro Max
recommends at most about 5 top-level items; Taste expects 4 to 6 plain nouns.
`active` is computed in the markup, but there is no `.nav-link.active` rule, so
the current page is not visibly marked. At 1024px, the brand wraps to two lines.

Fix direction:

- Consolidate to 5 or fewer primary links, for example: Expertise, Projects,
  Articles, About, Contact. Keep Consulting as the one CTA or as a primary nav
  item if it is the main offer.
- Add `aria-current="page"` and a visible active treatment.
- Move language, theme, and search into a clearly secondary utility group, or
  hide some utilities below a larger breakpoint.
- Keep the brand on one line and move the mobile menu breakpoint if needed.

### P2-2: Primary action wording is inconsistent

Locations: `Header.astro`, `HomePage.astro:58-73`,
`ConsultingPage.astro:131-140`, `siteContent.ts:44-46, 70`.

The same `/consulting` target appears as "Discuss a project", "Explore
Consulting", "Explore consulting", "View consulting", and "Start a
conversation". Taste found three labels for one target and a closing action
that does not match the primary action. The hero's primary action goes to
`/projects`, while the nav's primary action goes to the consultancy CTA.

Fix direction:

- Define one primary conversion label and one destination. Use it in the nav,
  hero, consulting close, and article next-step blocks.
- Make "View work" and "Read articles" secondary text links.
- Keep Copy as Markdown as a utility below the hero, not an action in the
  primary row.

### P2-3: Contact form lacks inline errors and a recovery path

Location: `src/layouts/pages/ContactPage.astro:52-197`.

The form has visible labels, required markers, autocomplete, and a status
region. It relies on `form.checkValidity()` and `reportValidity()` for field
errors. There are no inline messages, no error summary linked to fields, no
`aria-invalid`/`aria-describedby`, and server errors use `role="status"` at the
bottom of the form. UI/UX Pro Max rates focusable error summaries and inline
errors as high priority.

Fix direction:

- Keep native validation for empty required checks, then show specific inline
  messages for name, email, and message after submit or blur.
- Add a focusable error summary at the top on failed submit, with links to
  fields and `role="alert"`.
- Use `aria-invalid` and `aria-describedby` per field.
- Keep entered values on error and reset only after confirmed success.
- Make the Send button loading state visually clear and prevent double submit.

### P2-4: Hover, press, and motion feedback are weak

Location: `src/styles/buttons.css`, `src/styles/navigation.css`.

Taste found the filled primary button and dark-mode nav links showed no visible
change on hover. Outline buttons and text links do answer. Cards and linked
images have no lift or image zoom. There is no authored hero entrance. This is
not a reason to add heavy animation, but the current interaction layer feels
inert.

Fix direction:

- Give every button a visible hover and pressed state. Primary buttons need a
  clear fill or border response; nav links need a state that differs from their
  resting white.
- Add one quiet hover behavior to linked cards and project covers (2px lift or
  1.02 image zoom).
- Add one restrained hero entrance and respect `prefers-reduced-motion`.
- Keep transitions around 150-250ms and do not use scroll-reveal on every
  section.

### P2-5: Mermaid and below-fold assets hurt article performance

Locations: `src/layouts/Base.astro:320-340`, `src/layouts/components/BlogCard.astro`,
`src/layouts/PostSingle.astro:109-140`, `src/layouts/helpers/SearchModal.tsx`.

Taste `perf.mjs`:

- Home loads 267 KiB gzip JS (8 files, 865 KiB parsed). Search is loaded on all
  pages even if never opened.
- Article loads 486 KiB gzip JS across 74 files, 1,335 KiB parsed. Mermaid is
  the main added cost.
- Below-fold SVG covers and the author avatar are not lazy and are wider than
  needed. SVG cover files are 1200px natural width for 371-416px displays.
- The article at 390 had one 144ms long task and 94ms blocking time.

Fix direction:

- Pre-render Mermaid to SVG at build time if practical, or dynamically import
  Mermaid only when a diagram approaches the viewport. Measure both.
- Lazy-load below-fold images. Add responsive sizing or use a lighter cover
  variant for cards. Re-encode the avatar at display size.
- Load search on user intent (focus/click) or idle instead of shipping the full
  React search modal on every page. Remove the duplicate listener pattern.
- Re-run `perf.mjs` after changes. Target 0 FAIL on article pages.

### P3-1: Footer hierarchy is weak

Location: `src/layouts/partials/Footer.astro:20-48`.

Footer links and branding are centered in loose rows, with a lone social icon at
the far right and a full-width copyright bar. At mobile, the alignment collapses
into wrapped centered rows and a standalone GitHub icon. It is functional but
not part of the editorial system.

Fix direction:

- Use one left-aligned footer grid: brand and short descriptor on the left,
  grouped link columns on the right, utility/legal row below.
- Keep touch targets at least 44px and align the social icon with the grid.

### P3-2: Copy as Markdown is over-prominent for human visitors

Locations: `src/layouts/partials/PageHeader.astro:22-28`,
`src/layouts/pages/HomePage.astro:74-82`, `src/layouts/PostSingle.astro:55-64`,
`src/layouts/components/CopyMarkdown.astro`.

The control appears in the home hero and every page header, including
`/contact`, and as a split control with an icon-only second target. It is a
useful AEO/agent feature, but it competes with the main action and creates the
smallest touch targets on the site.

Fix direction:

- Keep Copy as Markdown on articles and useful resource pages. Move it below the
  hero on home and remove it from Contact.
- Make it a single button with one 44px target on mobile. Put the raw Markdown
  link in a secondary menu or a plain "View Markdown" link.

### P3-3: Create PRODUCT.md and DESIGN.md

The repo has no `PRODUCT.md` or `DESIGN.md`. The template setup and ad hoc page
sections have drifted into repeated eyebrow patterns, gradient headers, and
inconsistent CTA labels. Impeccable's `init` and `document` workflows exist for
exactly this.

Fix direction:

- Write `PRODUCT.md`: who buys, what is sold, proof, primary CTA, boundaries,
  and content principles.
- Write `DESIGN.md`: colors, type scale, spacing, section patterns, button and
  card rules, cover system, motion, focus and active states.
- Use them as the contract for the next redesign. Do not regenerate them with
  `--force` over existing decisions.

## Skill-by-skill readout

### UI/UX Pro Max

Strong: basic contrast, labels, image dimensions, no horizontal scroll, focus
target goal is understood in some components, fast static output.

Gaps: visible focus on every control, keyboard navigation, mobile touch targets,
form error recovery, active nav state, primary action clarity, one visual
direction rather than gradients and rainbow covers.

### Taste Skill

Strong: honest, specific project proof; no slop vocabulary; clear article
structure; type sizes in body copy mostly readable on desktop; image dimensions
set.

Gaps: hero alone on first screen, one section per screen, text-only cards,
no hover/press layer, H1 category and first-screen fact, eyebrow kickers,
nested cards, violet covers, footer/container alignment. The strict checker is
not the final law, but the repeated failures point at the same thing: the
layout is assembled from generic blocks rather than composed for this business.

### Impeccable

Strong: coherent dark/light token use, readable contrast, good semantic
skeleton, real content, no decorative glass or gradient text, no fake proof.

Gaps: craft-floor kickers, side-tab TL;DR, nested cards, missing browser
surface states, missing focus rings, no authored motion, search dialog and
mobile nav accessibility, performance cost of Mermaid and client search. The
site needs a visible product/design contract before polishing.

## Recommended order

1. **Accessibility foundation:** mobile menu button, skip link, global focus
   ring, search dialog/focus trap, touch target sizing.
2. **Reading experience:** article prose width, article H1 scale, mobile
   gutters, table sizing, TL;DR callout border.
3. **Conversion and home:** rewrite H1 and hero around the buyer and service,
   one primary CTA, one hard fact, remove hero clutter and eyebrows.
4. **Design specificity:** replace gradient page headers and text-only card
   grids with editorial sections and real project/demo visuals. Unify covers
   and remove violet.
5. **Forms and navigation:** inline contact validation, simplified nav,
   active state, fixed 1024 header wrap.
6. **Performance and interaction:** Mermaid build-time or on-view import,
   lazy/responsive images, on-demand search, hover/press and hero entrance.
7. **Write PRODUCT.md and DESIGN.md**, then use the skills again to check the
   result.

## Suggested Impeccable pass sequence

- `$impeccable audit` for the baseline and post-fix technical score.
- `$impeccable harden` for mobile nav, search dialog, contact recovery, and
  focus states.
- `$impeccable typeset` for article measure and hierarchy.
- `$impeccable layout` for hero, section rhythm, and card/nesting cleanup.
- `$impeccable clarify` for H1s and CTA wording.
- `$impeccable bolder` for a stronger authored consultancy identity and proof.
- `$impeccable optimize` for Mermaid, images, and search bundle.
- `$impeccable polish` as the final pass after fixes.

Do not start with polish alone. The largest gains come from fixing the
positioning, information hierarchy, accessibility, and article readability
before changing colors or shadows.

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
