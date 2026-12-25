---
title: 'Next.js or Nuxt for Solo Projects? How I Decide'
description: 'Practical trade-offs after shipping MindLog AI and FinTracker with Next.js alongside this Nuxt 4 portfolio—no framework tribalism.'
date: 2026-09-26
image: /blog/next-vs-nuxt.webp
minRead: 4
author:
  name: Alifian Zulfaani
  avatar:
    src: /about/me.webp
    alt: Alifian Zulfaani
---

Over the last several projects I've bounced between two ecosystems: **Next.js** for *MindLog AI* and *FinTracker*, and **Nuxt 4** for this portfolio. The usual question comes up fast: which one feels better?

Honestly, both are mature and great to work with. For me, the choice comes down to the shape of the project and day-to-day maintenance comfort.

## When I lean toward Nuxt

- **Content-driven sites & company profiles.** Pairing `@nuxt/content`, `@nuxt/image`, and `@nuxt/ui` makes going from YAML/Markdown files to SEO-ready pages remarkably smooth.
- **Less boilerplate.** Auto-imported composables, utilities, and components keep pages short and readable—really helpful when building solo alongside other work.
- **Centralized configuration.** Images, route rules, prerendering, and runtime config all live neatly inside `nuxt.config.ts`.

## When I pick Next.js

- **Interactive web apps in the React ecosystem.** When you want fast access to shadcn/ui, Server Actions, or React-first libraries, Next.js still has the deepest ecosystem and references.
- **Tightly coupled auth & server logic.** In *MindLog AI*, Server Actions made calling Gemini AI and querying Drizzle feel seamless without spinning up separate REST routes.
- **Frictionless Vercel deploys.** Going from repo to live URL rarely takes extra wiring.

## One thing people often overlook

For apps that need a **super-light public landing page** alongside a heavy admin workspace (like *Alfaratha Store*), full SSR isn't always necessary. **React + Vite + Supabase** stays fast, builds cleanly, and lets you code-split admin routes effortlessly.

So instead of debating frameworks for days, I usually just ask one question: *is this project heavier on content/SEO or interactive app logic?* Then I start building—a shipped project always beats the loudest stack online.
