---
title: "Why I Built This Site with Astro"
meta_title: "Why I Built This Site with Astro"
description: "A content-first tutorial and course site should be fast, easy to publish to, and simple to maintain. That is why I started with Astro."
date: 2026-12-04T09:00:00Z
image: "/images/tutorial-astro.svg"
categories: ["Developer Tools"]
author: "Shahriar Robbani"
tags: ["astro", "markdown"]
draft: false
---

This site needs to do three things well: publish tutorials, present courses, and make it easy for teams to start a conversation about working together.

I could have reached for a heavy application framework or a hosted site builder. Instead, I chose Astro.

## Content is just Markdown

Every tutorial is a Markdown file in the repository. That keeps writing fast and keeps content portable. If I want to move a tutorial somewhere else later, I copy a file.

Astro content collections add typed frontmatter on top. A missing title or malformed date becomes a build error instead of a broken page.

## Fast by default

Astro ships HTML and CSS first. Interactive pieces such as the search dialog and theme switcher are isolated components. There is no large client-side runtime wrapping the whole site.

For a tutorial site, that matters. Readers often arrive from a search result on a slow connection. A fast first render makes a better first impression.

## One codebase for pages and content

The site uses a free MIT-licensed starter, Astroplate, for the blog, tags, search, and dark mode. I added two small data-driven pages on top:

- `/courses` for course offerings and interest links
- `/consulting` for consulting, workshops, and technical content work

Both are plain Astro pages backed by small TypeScript data files. No database, no CMS, no moving parts to babysit.

## Easy to extend later

When the site grows, Astro can handle it. I can add MDX for interactive lesson components, generate pages from a courses collection, or connect a headless CMS without changing the public URLs.

For now, simple files are enough. That is the right amount of architecture for a site that is still finding its voice.

Want to build something similar? [Get in touch](/contact) if you want help with Astro content architecture or technical publishing.
