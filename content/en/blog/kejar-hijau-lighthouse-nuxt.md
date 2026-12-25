---
title: 'Chasing Green Lighthouse Scores in Nuxt: From 49 to 99 Desktop'
description: 'Unexpected bottlenecks that tanked Lighthouse scores on this Nuxt 4 portfolio and the simple fixes that moved the needle most.'
date: 2026-07-18
image: /blog/lighthouse-nuxt.webp
minRead: 4
author:
  name: Alifian Zulfaani
  avatar:
    src: /about/me.webp
    alt: Alifian Zulfaani
---

I used to assume a mostly static Nuxt 4 portfolio would automatically score high on Lighthouse. When I actually ran a mobile audit, Performance sat at **49** with a **6.1-second LCP**.

The assets looked small and the page itself was straightforward. Once I inspected the trace carefully, the real culprits turned out to be surprisingly simple.

## 1. Hero animations were blocking LCP for 5 seconds

This was the biggest surprise: 91% of the LCP time was spent in *Render Delay*, not image download. Both the hero heading and profile image were wrapped in `<Motion :initial="{ opacity: 0 }">`, waiting for `motion-v` to hydrate before fading in.

The fix was straightforward: render above-the-fold elements immediately at full opacity during SSR, and swap below-the-fold scroll reveals for a tiny `RevealOnScroll` component powered by `IntersectionObserver` and CSS transitions. Mobile LCP dropped from **6.1s to ~2.6s**.

## 2. `.webp` files that weren't actually WebP

Checking file metadata with `sharp` revealed three files carrying a `.webp` extension that were actually HEIF and JPEG underneath—one weighed over 140 KB at 1470px wide.

Re-encoding them into real WebP files sized to their actual slots cut their combined size by more than half.

## 3. Unused components loaded upfront

The global `Ctrl+K` command palette loaded `fuse.js` (~100 KB) on every page load even when nobody opened it, while `queryCollectionSearchSections` used `server: false`, causing the browser to fetch `sqlite3.wasm` eagerly.

Prerendering the search index on the server and mounting the search modal only when triggered removed unnecessary initial JavaScript.

## 4. Small reflows adding up inside TBT

The FAQ accordion had `:unmount-on-hide="false"` paired with an `<MDC>` parser inside each answer—even though every answer was plain text. Switching to plain `<p>` tags and allowing closed panels to stay unmounted cut Total Blocking Time from **3.1s down to ~780ms**.

## The result

On **Desktop**, the site hit **99 Performance, 100 Accessibility, 100 Best Practices, and 100 SEO**. On **Mobile**, Performance climbed from **49 to 75** with all other categories at **100** and **0 CLS**.

The takeaway is simple: don't guess performance problems. Run Lighthouse once, inspect *Render Delay* and *Long Tasks*, and you'll usually spot one or two early decisions doing most of the damage.
