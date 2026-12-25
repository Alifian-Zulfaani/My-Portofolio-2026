---
title: 'An Honest Take on "Vibe Coding": When It Helps and When It Hurts'
description: 'Practical notes from using AI in daily coding—where it genuinely speeds things up and where manual review still matters.'
date: 2026-05-20
image: /blog/vibe-code.webp
minRead: 3
author:
  name: Alifian Zulfaani
  avatar:
    src: /about/me.webp
    alt: Alifian Zulfaani
---

The term *vibe coding* has been everywhere lately. At its core, it's simple: describe what you want in plain language, take the generated code, check it in the browser, and iterate until it works.

After using this workflow across both personal and work projects, I think it's genuinely useful—as long as you know where to draw the line.

## Where it actually shines

- **Initial setup & boilerplate.** Zod schemas, CRUD scaffolds, forms, and Tailwind layouts move dramatically faster. Repetitive work that used to take half a day now takes minutes.
- **Quick prototyping.** When testing a flow or UI direction, AI gets something clickable on screen fast so you can validate ideas early.
- **Picking up unfamiliar tools.** Asking for examples tailored to your exact codebase beats jumping across ten documentation tabs.

## Where it bites back later

- **Subtle bugs that hide in edge cases.** Code that looks fine on the first try can break on caching, state, or navigation transitions. If you don't understand your own flow, debugging takes way longer.
- **Messy structure over time.** Blindly pasting generated snippets creates duplicated components, bloated files, and inconsistent helper names.
- **Security cannot be outsourced.** Input validation, database access policies (RLS), and API key handling always need a careful human review.

## How I use it now

Simple rule: **let AI type the boring parts, keep architecture decisions and final review in your own hands.**

Before moving to the next feature, I quickly check three things: is the code still readable, is there duplication I should extract, and if it breaks tomorrow do I know which file to open first? As long as those three answers are yes, *vibe coding* actually makes building software a lot lighter.
