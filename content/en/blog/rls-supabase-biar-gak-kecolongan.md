---
title: 'Using Supabase? Don’t Forget RLS and Sensitive Column Locks'
description: 'A practical security checklist from building a POS system and an AI journal with Supabase so user data stays genuinely protected.'
date: 2026-11-28
image: /blog/supabase-rls.webp
minRead: 4
author:
  name: Alifian Zulfaani
  avatar:
    src: /about/me.webp
    alt: Alifian Zulfaani
---

The best part about Supabase is obvious: PostgreSQL, auth, storage, and realtime work together in minutes. But because calling it from the frontend feels so effortless, it's dangerously easy to assume that hiding a button in the UI means your data is secure.

While building *Alfaratha Store* (e-catalog + POS) and *MindLog AI*, these five checks became my baseline before every deploy.

## 1. Enable RLS on every exposed table

As soon as a table lives in the `public` schema, turn on **Row Level Security (RLS)** and write explicit policies. For public catalogs, `anon` only gets `SELECT`. Internal tables like transactions, stock logs, and staff profiles stay completely closed to public reads.

## 2. Enforce roles inside the database

*Alfaratha Store* separates Supervisor, Warehouse Admin, and Cashier permissions. Checking roles in the UI keeps the interface clean, while RLS policies and `SECURITY DEFINER` database functions act as the real gatekeepers if anyone hits the endpoint directly.

## 3. Never expose sensitive columns publicly

If cost price (`cost_price` / COGS) sits on the same table as public product variants, don't fetch every column and simply hide it in React. Revoke column-level grants from `anon` so sensitive values never leave the database for public visitors.

## 4. Keep critical multi-step writes atomic

Operations like POS checkout (stock check, invoice generation, cost snapshot, stock deduction) or voiding a receipt belong inside a single atomic **PL/pgSQL RPC** using row locks (`FOR UPDATE`). If anything fails mid-way, the whole transaction rolls back cleanly.

## 5. Keep AI calls and secret keys on the server

When integrating APIs like Gemini, never expose keys or trust client-submitted prompt context. Route calls through Server Actions or backend APIs that verify the user session first and fetch the user's records directly from the database.

Taking the time to set these up early adds a little effort upfront—but it's far better than scrambling to lock things down after real users are already onboard.
