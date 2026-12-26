# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Engineering leaders, platform teams, and senior developers who run Java and Spring Boot systems in regulated or security-sensitive environments. They arrive from search, a shared article, the public demo, or word of mouth. They need a focused review, assessment, or workflow they can defend to their own team, not a full agency retainer.

## Product Purpose

Shahriar Robbani's consultancy site has four jobs:

1. Explain the focused engagements on offer: architecture reviews, Java and Spring Boot work, AI integration assessments, vulnerability-management workflows, and implementation reviews.
2. Show public, reproducible evidence through articles, projects, and the recorded CRA remediation demo.
3. Let a buyer start a conversation through the contact form.
4. Publish bilingual (English and German) technical articles that stand on their own without a sales pitch.

Success means a qualified visitor understands the scope, sees real evidence, and sends a specific project enquiry.

## Positioning

Independent software engineering and technology consulting for Java and Spring Boot teams. Engagements are scoped as focused work alongside the consultant's full-time role. The site does not claim to be an agency, a security certification body, or a managed service provider.

## Operating Context

- Static Astro site built on Astroplate patterns (layouts, components, Tailwind v4 theme tokens, theme generator, content collections, discovery and LLM generators) and deployed on Cloudflare Workers.
- English pages live at the root; German pages mirror them under `/de`.
- Navigation, UI labels, and page copy come from `src/config/config.json`, `src/i18n/ui.ts`, and `src/data/siteContent.ts`.
- The contact form posts to `/api/contact`; booking uses the first-party `/book` redirect to external Calendly, not an embedded scheduler. `/book` logs an aggregate `booking_click` event without cookies or PII.
- Search uses the generated index in `.json/search.json`, fetched on first open.

## Capabilities and Constraints

- No prices, package tiers, guarantees, certifications, client names, testimonials, or outcome metrics may be invented.
- Pricing is a fixed price per application, agreed after the check; no price is displayed. Impressum data is in place; legal review remains open. The AI Pilot offer is confirmed and stays in the shared offers block; no dedicated AI page or campaign without a new owner decision. Booking uses `/book` → `https://calendly.com/robbani/free-30-minute-call`; `/contact` stays for general inquiries. Do not invent values or add pages before those decisions.
- Evidence is limited to what is published: the CRA demo (live URL, source repository, recorded 9 to 0 OSV result for a specific Log4j upgrade in an isolated scope), articles, and the projects page.
- Bilingual parity is required: every page or section change must hold for both English and German.
- No `The Weekend Projects` or `theweekendprojects.com` references anywhere.
- Do not edit `src/styles/generated-theme.css` by hand. Change `src/config/theme.json` or the style layers and run `node scripts/themeGenerator.js`.

## Brand Commitments

Three-word personality: **honest, restrained, technical**.

- Voice: first-person, plain, specific, no hype, no filler, no scare tactics.
- Brand name: `Shahriar Robbani`. The site is the person, not a fabricated studio brand.
- Evidence stays attached to its scope and date. The demo result is labeled as historical and not a security guarantee.
- One conversion action everywhere: `Book a free 30-minute call` (`Kostenloses 30-Minuten-Gespräch buchen`), opening the first-party `/book` redirect in a new tab; `/book` logs `booking_click` then redirects to Calendly. Contact page heading stays `Contact` / `Kontakt`; article author link says `Consulting` / `Beratung`; course interest links stay course-specific; `/contact` stays for general inquiries.
- Articles must stay useful without a CTA; a CTA is added only where it fits honestly.

## Evidence on Hand

- `doc-8` and `doc-9` (`backlog doc view doc-8 --plain`,
  `backlog doc view doc-9 --plain`): the audits that drove the current design
  pass and their resolution.
- `src/content/blog/` and `src/content/blog-de/`: paired technical articles with local SVG covers.
- `src/layouts/pages/ProjectsPage.astro`: project evidence, live demo, source links, and stated limits.
- `public/images/og-image.svg` and localized variants: generated social cards.
- No testimonials, logos, certifications, or pricing exist in the repository.

## Product Principles

1. **Evidence before claims.** Every number and capability is traceable to a public artifact or an existing page.
2. **One clear next step.** A visitor always knows the single action that starts a conversation.
3. **Read first.** Typography, measure, and tables serve long technical articles before decoration.
4. **Reuse the template.** Extend Astroplate components, tokens, and scripts before adding custom systems.
5. **Say less, prove more.** Cut filler and keep the scope, limits, and dates exact.

## Accessibility & Inclusion

- Target WCAG 2.1 AA: visible focus rings on every interactive control, skip link, keyboard-operable mobile menu and search dialog, and 44px minimum touch targets.
- Form errors use an accessible summary, inline messages, `aria-invalid`, and value retention.
- `prefers-reduced-motion` disables entrance and transition motion.
- Both languages set `lang` and localized metadata and labels.
- Search and theme controls carry localized accessible names.
