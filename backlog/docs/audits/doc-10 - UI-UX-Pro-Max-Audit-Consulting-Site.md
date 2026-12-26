---
id: doc-10
title: 'UI/UX Pro Max Audit: Consulting Site'
type: other
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:30'
tags:
  - audit
  - ui-ux
  - history
---
# UI/UX Pro Max Audit: Consulting Site

Date: 2026-12-25

Skill: `ui-ux-pro-max` (local skill at `C:\workspaces\ai-showcase\ui-ux-pro-max-skill\.claude\skills\ui-ux-pro-max`).

## Inputs

- Product: B2B technical software engineering consulting and technical writing.
- Audience: engineering leaders and teams in Germany and English-speaking markets.
- Stack: Astro 7 + Tailwind CSS v4 (`src/config/config.json`, `src/styles/main.css`).
- Screens: home, consulting, projects, expertise, contact, articles, about, courses, topics, German equivalents.
- Hard constraints: no invented clients, logos, certifications, metrics, testimonials, or pricing.

## Commands run

```powershell
python scripts/search.py "editorial technical consulting firm professional" `
  --design-system -p "Shahriar Robbani Consulting" `
  --variance 3 --motion 2 --density 4

python scripts/search.py "consulting professional services B2B" --domain product -n 4
python scripts/search.py "editorial professional services warm minimal" --domain style -n 3
python scripts/search.py "trust authority conversion B2B consulting" --domain landing -n 3
python scripts/search.py "professional editorial consulting serif sans trustworthy" --domain typography -n 3
python scripts/search.py "B2B consulting professional trust neutral" --domain color -n 3
python scripts/search.py "responsive images picture accessibility" --stack astro -n 3
python scripts/search.py "responsive container mobile-first focus" --stack html-tailwind -n 3
```

Topic searches also run for active nav state, touch spacing, focus obscured
by sticky header, error summary, reduced motion, and heading hierarchy.

## Generated design system recommendation

- Product match: **B2B Service**; secondary style references: Accessible & Ethical,
  Minimalism & Swiss Style, Bento grid, micro-interactions.
- Pattern: **Trust & Authority + Conversion** (hero credibility -> proof ->
  solution overview -> clear CTA path).
- Style: **Minimalism & Swiss Style**; light and dark supported; subtle hover
  200-250ms; sharp shadows if any; clear type hierarchy.
- Recommended palette: navy/blue professional set (`#0F172A`, `#334155`,
  `#0369A1`, `#F8FAFC`, `#020617`, `#E8ECF1`, `#E2E8F0`).
- Recommended typography: **EB Garamond / Lato** for formal trust; alternatives
  Newsreader / Roboto or Lexend / Source Sans 3.
- Motion: subtle scroll reveal 300-400ms, reduced-motion final state.
- Avoid: playful design, hidden credentials, purple/pink gradients, excessive
  animation, dark mode by default.
- Pattern conversion notes: proof logos, certifications, case studies,
  transparent pricing, low-friction form, accessible carousel. Logos, certs,
  and pricing are not available under the site's honesty constraints; public
  demo evidence and the contact form are the honest substitutes.

## Current site against recommendation

| Area | Status | Notes |
| --- | --- | --- |
| B2B service pattern | Partial / aligned | Hero -> public demo evidence -> expertise -> project proof -> recent articles -> contact CTA. No logo/cert/pricing wall by constraint. |
| Minimal editorial style | Aligned | Warm stone surfaces, rust accent, serif display + sans body, restrained motion. |
| Palette | Deliberate deviation | Current warm stone/rust (`#171412`, `#9a3412`, `#fb923c`, `#f6f3ee`) vs generated navy/blue. Both pass contrast. |
| Typography | Deliberate deviation | Source Serif 4 + IBM Plex Sans vs EB Garamond + Lato. Current pair is technical/editorial and local-hosted. |
| Motion | Lighter than recommended | Hero entrance only + hover states; reduced-motion supported. No scroll reveals. |
| Visual proof | Gap | No client logos, certifications, real product screenshots, or statistics beyond the public CRA demo. Needs real assets or stays text-led. |

## Pre-delivery checklist

| Check | Result | Evidence |
| --- | --- | --- |
| No emoji as icons | Pass | SVG / react-icons; data arrow `9 -> 0` is content, not an icon. |
| `cursor-pointer` on clickable controls | Pass | Base button rule; anchors native pointer. |
| Hover states 150-300ms | Pass | Buttons 200ms; nav links default 150ms; theme switch 300ms. |
| Light text contrast >= 4.5:1 | Pass | Text `#44403c` on white; muted `#6b6560` on `#f6f3ee` 5.19:1; primary `#9a3412` on white 7.31:1. |
| Focus visible | Pass | Global 2px `:focus-visible` outline in light/dark; skip link; modal focus trap and restore. |
| Reduced motion respected | Pass | `prefers-reduced-motion` rule disables animation and transitions. |
| Responsive 375 / 768 / 1024 / 1440 | Pass | Live header 76px one row; no overflow; hero ends at fold on desktop; checks also cover 320-1920. |

## UX guideline checks

| Rule | Result | Evidence |
| --- | --- | --- |
| Active nav state | Pass | `.nav-link.active` color + underline at `lg+`, color on mobile. |
| Touch spacing >= 8px | Pass | Utility `gap-2`; nav `space-x-2`; footer `gap-x-6`; tag gaps `gap-2`. |
| Touch target size | Pass | Interactive targets 44px minimum; footer links and tags fixed. |
| Focus not obscured | Pass | `scroll-padding-top: calc(var(--header-height) + 1rem)`; sticky header height matches token. |
| Error summary + inline errors | Pass | `role="alert"` summary links focus fields; inline errors; field `aria-invalid` / `aria-describedby`. |
| Input preserved on failed submit | Pass | Form resets only on success; validation and server errors keep values. |
| Validation on blur | Minor gap | Validates on submit and clears on input; no blur validation. |
| Heading hierarchy | Pass | 0 skipped levels across built HTML; mobile scale separated from H1. |
| Astro image optimization / lazy | Pass | `astro:assets` Image for raster; SVG `<img>`; below-fold lazy; eager hero. |

## Verdict

No new blocking accessibility or responsive defects from the UI/UX Pro Max
checklist. The open decisions are design-level, not bugs:

1. Keep warm editorial palette/type, or switch to generated navy/blue and
   EB Garamond/Lato.
2. Add real proof visuals (screenshots, diagrams, client-approved marks) to
   replace text-only sections.
3. Optional 300-400ms scroll reveal, or keep current lighter motion.
4. Add on-blur form validation if desired.

Generated `MASTER.md` was not persisted into the repository because its
navy/blue palette and font pairing conflict with the existing `DESIGN.md`
contract until the owner chooses one direction.
