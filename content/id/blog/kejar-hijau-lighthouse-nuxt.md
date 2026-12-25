---
title: 'Ngejar Hijau di Lighthouse Nuxt: Dari 49 ke 99 Desktop'
description: 'Beberapa penyebab tak terduga yang bikin skor Lighthouse portofolio Nuxt 4 ini anjlok dan perbaikan simpel yang dampaknya paling kerasa.'
date: 2026-07-18
image: /blog/lighthouse-nuxt.webp
minRead: 4
author:
  name: Alifian Zulfaani
  avatar:
    src: /about/me.webp
    alt: Alifian Zulfaani
---

Awalnya aku kira portofolio statis pakai Nuxt 4 otomatis bakal ngebut. Ternyata begitu dites pakai Lighthouse mobile, skor Performance cuma mentok di **49** dengan LCP sampai **6,1 detik**.

Padahal aset gambarnya kelihatan kecil dan halamannya juga cuma landing page sederhana. Setelah dibedah satu per satu, ternyata biang keroknya bukan hal yang rumit.

## 1. Animasi Hero nahan LCP sampai 5 detik

Ini yang paling bikin kaget: 91% waktu LCP ternyata habis di *Render Delay*, bukan di ukuran gambar. Gara-garanya, gambar profil dan judul di Hero dibungkus `<Motion :initial="{ opacity: 0 }">` yang menunggu JavaScript `motion-v` selesai hidrasi dulu baru mulai muncul.

Solusinya cukup lugas: elemen *above the fold* langsung tampil tanpa `opacity: 0` di SSR, sementara animasi scroll di bawahnya aku ganti pakai komponen `RevealOnScroll` berbasis `IntersectionObserver` + transisi CSS biasa. LCP mobile langsung turun dari **6,1 detik ke ~2,6 detik**.

## 2. File `.webp` yang ternyata bukan WebP

Pas dicek metadata-nya pakai `sharp`, ada tiga gambar yang ekstensinya `.webp`, tapi format aslinya masih HEIF dan JPEG—satu file bahkan tembus 140 KB untuk ukuran 1470px.

Setelah dikonversi ulang ke WebP asli dan ukurannya disesuaikan dengan slot tampilnya, total ukuran ketiga gambar itu turun lebih dari separuh.

## 3. Komponen yang nggak dipakai tapi tetap dimuat

Di layout utama, command palette pencarian (`Ctrl+K`) ikut dimuat sejak awal lengkap dengan `fuse.js` (~100 KB), dan `queryCollectionSearchSections` sempat diset `server: false` yang bikin browser narik `sqlite3.wasm`.

Setelah datanya di-prerender di server dan modal search baru di-mount saat user menekan `Ctrl+K`, beban JS awal turun drastis.

## 4. Reflow kecil yang numpuk di TBT

Komponen accordion FAQ awalnya dipasang `:unmount-on-hide="false"` plus parser `<MDC>` di dalam setiap jawabannya—padahal isinya cuma teks biasa. Mengubahnya ke teks polos dan membiarkan panel tertutup tidak di-render langsung memangkas Total Blocking Time dari **3,1 detik ke ~780 ms**.

## Hasilnya

Di **Desktop**, skornya langsung tembus **99 Performance, 100 Accessibility, 100 Best Practices, 100 SEO**. Di **Mobile**, Performance naik dari **49 ke 75** dengan ketiga kategori lain tetap **100** dan CLS **0**.

Pelajarannya simpel: jangan nebak-nebak soal performa. Jalankan Lighthouse sekali, lihat bagian *Render Delay* dan *Long Tasks*—sering kali masalah terbesarnya ada di satu-dua keputusan kecil yang nggak sengaja kita pasang di awal.
