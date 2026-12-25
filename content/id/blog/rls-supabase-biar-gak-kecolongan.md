---
title: 'Pakai Supabase? Jangan Sampai Lupa RLS dan Kunci Kolom Sensitif'
description: 'Checklist keamanan sederhana dari pengalaman bangun aplikasi POS dan jurnal AI dengan Supabase supaya data pengguna tetap aman.'
date: 2026-11-28
image: /blog/supabase-rls.webp
minRead: 4
author:
  name: Alifian Zulfaani
  avatar:
    src: /about/me.webp
    alt: Alifian Zulfaani
---

Enaknya pakai Supabase itu jelas: database PostgreSQL, auth, storage, sampai realtime bisa langsung jalan dalam hitungan menit. Tapi justru karena saking gampangnya dipanggil dari frontend, ada satu kebiasaan bahaya yang sering kejadian—nganggap "tombolnya sudah disembunyikan di UI" berarti datanya sudah aman.

Waktu ngerjain *Alfaratha Store* (e-catalog + POS kasir) dan *MindLog AI*, ada beberapa langkah pengamanan yang sekarang selalu aku cek sebelum deploy.

## 1. Nyalakan RLS di setiap tabel tanpa kecuali

Begitu tabel dipakai di `public` schema, pastikan **Row Level Security (RLS)** aktif dan policy-nya ditulis eksplisit. Untuk data publik seperti katalog produk, role `anon` cukup diberi izin `SELECT`. Untuk tabel internal seperti transaksi, mutasi stok, atau profil staf, tutup total dari publik.

## 2. Pisahkan hak akses per role di level database

Di *Alfaratha Store* ada tiga peran: Supervisor, Admin Gudang, dan Kasir. Pengecekan role memang ada di frontend supaya UI rapi, tapi penentu akhirnya tetap ada di policy RLS dan fungsi database (`SECURITY DEFINER`). Jadi kalaupun ada yang mencoba memanggil endpoint secara manual, database tetap menolak.

## 3. Jangan buka kolom sensitif ke publik

Misalnya harga modal (`cost_price` / HPP) ada di tabel yang sama dengan data varian produk. Daripada mengirim semua kolom lalu menyembunyikannya di komponen React, cabut grant kolom sensitif itu dari role `anon`—jadi nilainya memang nggak pernah sampai ke browser pengunjung.

## 4. Transaksi penting jangan dipecah di client

Untuk proses seperti checkout POS (validasi stok, buat nomor faktur, simpan snapshot HPP, kurangi stok) atau pembatalan faktur (*void*), lebih aman dibungkus jadi satu **PL/pgSQL RPC** yang atomik dengan penguncian baris (`FOR UPDATE`). Kalau di tengah jalan ada error, seluruh transaksi otomatis batal—nggak ada cerita stok terpotong tapi faktur gagal masuk.

## 5. Simpan panggilan AI & secret key tetap di server

Kalau aplikasi terhubung ke API seperti Gemini, jangan pernah menaruh API key atau logika prompt sensitif di client. Panggil lewat Server Action atau backend API yang memvalidasi sesi user dulu baru membaca data milik user tersebut langsung dari database.

Setup seperti ini memang nambah waktu di awal, tapi jauh lebih tenang dibanding baru panik setelah aplikasi dipakai banyak orang.
