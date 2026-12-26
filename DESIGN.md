---
name: Shahriar Robbani - Warm Editorial Technical
description: Warm stone surfaces, rust primary, IBM Plex Sans body with Source Serif 4 display headings, evidence-led editorial layout.
colors:
  primary: "#9a3412"
  primary-hover: "#7c2d12"
  primary-dark: "#fbbf24"
  body: "#ffffff"
  body-dark: "#171412"
  surface-light: "#f6f3ee"
  surface-light-dark: "#211d19"
  border: "#e5e2dc"
  border-dark: "#3a342e"
  text: "#44403c"
  text-dark: "#1c1917"
  text-light: "#6b6560"
  text-darkmode: "#c9c3bc"
  text-darkmode-strong: "#faf7f2"
  text-darkmode-muted: "#a8a29e"
  cover-ink: "#171412"
  cover-rust-deep: "#3b1a10"
  cover-rust: "#9a3412"
  cover-amber: "#fb923c"
typography:
  display:
    fontFamily: '"Source Serif 4 Variable", serif'
    fontWeight: 700
    lineHeight: 1.12
  heading:
    fontFamily: '"Source Serif 4 Variable", serif'
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: '"IBM Plex Sans Variable", sans-serif'
    fontWeight: 400
  lead:
    fontFamily: '"IBM Plex Sans Variable", sans-serif'
    fontSize: "1.125rem"
    lineHeight: 1.625
  label:
    fontFamily: '"IBM Plex Sans Variable", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 600
  base:
    fontSize: "16px"
  scale: 1.2
rounded:
  control: "0.5rem"
  panel: "0.75rem"
spacing:
  container: "1320px"
  gutter-mobile: "24px"
  gutter-desktop: "32px"
  section: "80px / 96px large"
  section-sm: "56px / 64px large"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "44px"
  button-primary-dark:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.control}"
    height: "44px"
  button-outline:
    borderColor: "{colors.primary}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
    height: "44px"
  text-link:
    textColor: "{colors.primary}"
    underline: "on hover, 2px offset 4px"
  hero-fact:
    backgroundColor: "{colors.surface-light}"
    borderColor: "{colors.border}"
    rounded: "{rounded.panel}"
    padding: "24px / 28px large"
---

# Design System: Shahriar Robbani

## Overview

**Creative North Star: "Warm editorial technical."**

The site reads like a technical journal run by a practicing consultant: white paper in light mode, warm ink-black in dark mode, stone rules, and one rust accent used for action and proof. IBM Plex Sans carries reading and interface text; Source Serif 4 carries display headings and numbers. Layout is left-aligned, rule-separated, and spacious. Evidence sits beside the claim that needs it.

**Key Characteristics:**
- Warm neutral surfaces and stone borders; rust is the only accent in light mode, amber in dark mode.
- Serif headings, sans body; no uppercase kickers above headings.
- Rules and editorial rows instead of floating rounded cards.
- One primary action per page: `Book a free 30-minute call` / `Kostenloses 30-Minuten-Gespräch buchen`, opening the first-party `/book` redirect in a new tab; `/book` logs an aggregate `booking_click` and redirects to Calendly. The contact page heading is `Contact` / `Kontakt`; the article author link is `Consulting` / `Beratung`; `/contact` remains for general inquiries.

## Colors

Tokens live in `src/config/theme.json` and compile to `src/styles/generated-theme.css`. Never hand-edit the generated file.

- **Primary:** rust `#9a3412` on white; amber `#fbbf24` on dark `#171412`.
- **Surfaces:** body `#ffffff` / `#171412`; alternate band and cards `#f6f3ee` / `#211d19`.
- **Text:** body `#44403c`, strong `#1c1917`, muted `#6b6560`; dark mode `#c9c3bc`, `#faf7f2`, `#a8a29e`.
- **Borders:** `#e5e2dc` light, `#3a342e` dark.

**The One Accent Rule.** Rust (or amber in dark mode) marks links, the primary button, focus rings, and the single proof number. It never fills large backgrounds or decorates section headings.

**The Cover Rule.** Generated covers, OG images, and avatars use only `#171412`, `#3b1a10`, `#9a3412`, and `#fb923c`. No violet, indigo, or cool gradients.

## Typography

- **Display and headings:** `Source Serif 4 Variable`, weight 700, tight leading. `.home-title` clamps from 2.25rem to 3.25rem; `.page-title` uses the theme h2 scale; `.article-title` runs 2rem to 2.5rem.
- **Body and UI:** `IBM Plex Sans Variable`, weight 400; labels and links 600.
- **Base and scale:** 16px base, 1.2 scale, set in `theme.json`.
- **Measure:** article prose is capped near 68ch; leads cap near 2xl width.
- **Numbers:** proof figures and editorial indexes use tabular numerals.

**The No-Kicker Rule.** Headings stand alone. Do not add an eyebrow, label, or uppercase tag line above a heading.

## Layout and Spacing

- Container max width `1320px`, gutters `24px` mobile and `32px` desktop.
- Sections use `.section` (`py-20 xl:py-24`) or `.section-sm` (`py-14 xl:py-16`).
- The home hero fills at least the first viewport minus the header height.
- Lists of capabilities, services, or steps use `.editorial-list` and `.editorial-row`: top and bottom rules, row dividers, two-column grid on `md+`, and a serif index number.
- Grid: the existing Astroplate `row` / `col-*` system.

## Components

- **Buttons:** `.btn` is 44px minimum height, rounded `0.5rem`. `.btn-primary` is the single conversion action (`Book a free 30-minute call` / `Kostenloses 30-Minuten-Gespräch buchen`) and opens `/book` in a new tab; `/book` logs the click and redirects to Calendly. `.btn-outline-primary` is the secondary button (for example `View Live Demonstration`). Tertiary actions use `.text-link` at 44px minimum height.
- **Hero fact panel:** `.hero-fact` sits beside the hero copy as a quiet stone panel with a small label, one serif proof number, a scoped disclaimer, and a text link.
- **Cards:** blog cards are editorial: cover, category, serif title, excerpt, and a clear read link. Do not nest cards inside cards.
- **Page header:** `.page-title` with breadcrumbs. Markdown copy is opt-in and appears only on articles and category guides.
- **Forms:** visible labels, `.form-input` at 44px height, error summary focused on submit failure, inline error text, and a disabled loading submit state.
- **Tables:** Markdown tables are wrapped in `.table-wrap` by the build so wide tables scroll instead of breaking mobile layout.
- **Search:** a `role="dialog"` modal with focus trap, Escape and overlay close, arrow-key results, and a lazy-fetched index.

## Motion

- One entrance animation on hero content: `.hero-enter`, fade plus 10px rise, 0.45s ease-out.
- Buttons lift 1px on hover and settle on press; links underline on hover.
- `prefers-reduced-motion: reduce` removes entrance animation and smooth scrolling.
- Mermaid diagrams import only when a diagram nears the viewport.

## Focus and States

- All interactive elements share one `:focus-visible` outline: 2px solid rust (amber in dark mode), 2px offset.
- Active navigation uses `aria-current="page"` and the accent color.
- Touch targets stay at or above 44px.

## Do's and Don'ts

### Do:
- Change tokens in `src/config/theme.json` and regenerate with `node scripts/themeGenerator.js`.
- Reuse `Base.astro`, `Header.astro`, `Footer.astro`, `PageHeader.astro`, `BlogCard.astro`, `ImageMod.astro`, `ThemeSwitcher.astro`, and the style layers.
- Pair every English change with its German counterpart.

### Don't:
- Don't add eyebrow labels, gradient page headers, glass panels, or violet/indigo accents.
- Don't add a second filled primary CTA for a different action on the same page.
- Don't edit `src/styles/generated-theme.css` manually.
- Don't hardcode navigation links in header or footer; use `src/i18n/ui.ts` and config.

## Where it lives

- `src/config/theme.json`: palette and font source tokens.
- `src/styles/generated-theme.css`: generated tokens, do not edit.
- `src/styles/base.css`, `buttons.css`, `components.css`, `navigation.css`, `search.css`, `utilities.css`: style layers.
- `src/layouts/`: `Base.astro`, `PostSingle.astro`, `partials/`, `components/`, `pages/`, `helpers/`.
- `scripts/generateTutorialCovers.mjs`, `generateOgImages.mjs`, `generateLocalizedImages.mjs`: cover and social image generators.
