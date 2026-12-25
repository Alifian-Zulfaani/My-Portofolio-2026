---
title: 'Next.js atau Nuxt buat Proyek Sendiri? Ini Pertimbanganku'
description: 'Perbandingan singkat setelah pakai Next.js di MindLog AI & FinTracker serta Nuxt 4 di portofolio ini—tanpa drama fanboy framework.'
date: 2026-09-26
image: /blog/next-vs-nuxt.webp
minRead: 4
author:
  name: Alifian Zulfaani
  avatar:
    src: /about/me.webp
    alt: Alifian Zulfaani
---

Dalam beberapa proyek terakhir aku bolak-balik pakai dua ekosistem: **Next.js** untuk *MindLog AI* dan *FinTracker*, lalu **Nuxt 4** untuk website portofolio ini. Pertanyaan yang paling sering muncul biasanya sama: enakan mana?

Jujur, dua-duanya udah matang banget. Buatku pilihan akhirnya lebih ke bentuk proyek dan kenyamanan ngurus kodenya sehari-hari.

## Kapan aku condong ke Nuxt

- **Situs berbasis konten & company profile.** Kombinasi `@nuxt/content`, `@nuxt/image`, dan `@nuxt/ui` bikin alur dari file YAML/Markdown sampai jadi halaman SEO-friendly terasa sangat mulus.
- **Minim boilerplate.** Auto-import composable, utils, dan komponen bikin kode halaman tetap pendek dan enak dibaca. Buat proyek solo yang dikerjain sambil disambi, ini lumayan ngurangin gesekan.
- **DX yang rapi dari awal.** Konfigurasi gambar, route rules, sampai prerender tinggal diatur di satu file `nuxt.config.ts`.

## Kapan aku pilih Next.js

- **Web app interaktif dengan ekosistem React yang luas.** Kalau butuh integrasi cepat dengan shadcn/ui, Server Actions, atau library tertentu yang memang *React-first*, Next.js masih paling gampang dicari referensinya.
- **Alur auth & API internal yang ketat.** Di *MindLog AI*, Server Actions bikin pemanggilan Gemini AI dan query Drizzle terasa langsung menyatu tanpa harus bikin banyak endpoint REST terpisah.
- **Deploy cepat ke Vercel.** Dari nol sampai live biasanya nggak banyak drama konfigurasi.

## Satu hal yang sering kelewat

Untuk aplikasi yang butuh **loading publik super ringan** tapi admin panel-nya kompleks (kayak *Alfaratha Store*), kadang malah nggak perlu memaksakan SSR penuh. **React + Vite + Supabase** sudah cukup kencang, simpel di-build, dan gampang diatur *code-splitting*-nya per rute.

Jadi daripada terlalu lama debat framework di awal, aku biasanya cuma tanya dua hal: *apakah proyek ini lebih berat di konten/SEO atau interaksi aplikasi?* Habis itu langsung jalan—soalnya produk yang kelar jauh lebih berarti daripada stack yang paling ramai dibahas.
