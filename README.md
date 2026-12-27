# 🚀 Alifian Zulfaani's Web Portfolio 2026

[![Nuxt 4](https://img.shields.io/badge/Nuxt-4.x-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white)](https://nuxt.com/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Nuxt UI v4](https://img.shields.io/badge/Nuxt_UI-v4.x-00C58E?style=for-the-badge&logo=nuxtdotjs&logoColor=white)](https://ui.nuxt.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org/)

Website portofolio pribadi modern, interaktif, dan berkinerja tinggi yang dibangun menggunakan **Nuxt 4** dan **Nuxt Content v3**. Portofolio ini dirancang untuk menampilkan profil profesional, pengalaman kerja, proyek yang telah dikerjakan, serta tulisan artikel (blog) dalam satu platform terintegrasi dengan performa optimal.

---

## ✨ Fitur Utama

- **⚡ Nuxt 4 Engine**: Menggunakan versi terbaru Nuxt dengan struktur direktori modern (`app/`) untuk performa rendering dan developer experience terbaik.
- **🎨 Tailwind CSS v4 & Nuxt UI v4**: Menggunakan utilitas styling terbaru Tailwind v4 yang dikombinasikan dengan komponen elegan dari Nuxt UI v4 (warna primer `indigo` dan netral `slate`).
- **📝 Headless CMS (Nuxt Content v3)**: Manajemen konten yang sangat mudah melalui file YAML dan Markdown. Seluruh data divalidasi menggunakan Zod schema di `content.config.ts`.
- **🌓 Mode Gelap/Terang (Dark & Light Mode)**: Dukungan penuh tema gelap dan terang dengan deteksi preferensi sistem otomatis.
- **🎬 Animasi Halus & Ringan**: Animasi scroll-reveal menggunakan komponen reusable `RevealOnScroll` berbasis CSS + `IntersectionObserver` (menghormati `prefers-reduced-motion`).
- **📸 Image Optimization**: Integrasi penanganan gambar menggunakan `@nuxt/image` dan skrip otomatisasi optimasi gambar berbasis **Sharp** untuk performa Lighthouse maksimal.
- **🔍 SEO & OG Image**: Dukungan optimalisasi mesin pencari (SEO) bawaan serta pembuatan gambar pratayang sosial secara dinamis menggunakan `nuxt-og-image`.
- **📱 Desain Responsif**: Tampilan yang dioptimalkan secara penuh untuk perangkat mobile, tablet, hingga desktop.

---

## 🛠️ Teknologi yang Digunakan

| Kategori               | Teknologi / Library                                                              | Deskripsi                                                                                        |
| :--------------------- | :------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| **Core Framework**     | [Nuxt 4](https://nuxt.com/) & [Vue 3](https://vuejs.org/)                        | Framework SSR/SSG progresif untuk membangun aplikasi web modern.                                 |
| **Styling & UI**       | [Tailwind CSS v4](https://tailwindcss.com/) & [Nuxt UI v4](https://ui.nuxt.com/) | Kerangka CSS utilitas modern dan komponen UI berbasis Tailwind CSS.                              |
| **Bahasa Pemrograman** | [TypeScript](https://www.typescriptlang.org/)                                    | Superset JavaScript untuk penulisan kode yang lebih aman (_type-safe_).                          |
| **Konten (CMS)**       | [@nuxt/content v3](https://content.nuxt.com/) & Zod                              | Mengelola data berbasis berkas lokal (.yml & .md) dengan validasi skema.                         |
| **Animasi**            | CSS + `IntersectionObserver` (`RevealOnScroll`)                                  | Reveal animasi ringan tanpa overhead library animasi berat & mendukung `prefers-reduced-motion`. |
| **Utility & State**    | [@vueuse/nuxt](https://vueuse.org/)                                              | Koleksi _composition utilities_ penting untuk Vue.                                               |
| **Iconography**        | [@iconify/json](https://iconify.design/) (Lucide & Simple Icons)                 | Penyedia ikon modern terintegrasi dengan Nuxt UI.                                                |
| **Image Compression**  | [Sharp](https://sharp.pixelplumbing.com/)                                        | Modul pemrosesan gambar berkinerja tinggi untuk konversi dan kompresi format WebP.               |
| **Database/Storage**   | `better-sqlite3`                                                                 | Digunakan secara internal untuk caching dan manajemen data cepat pada Nuxt Content.              |

---

## 📁 Struktur Folder & Fungsi

Project ini mengikuti struktur direktori **Nuxt 4** di mana semua logika aplikasi berada di dalam folder `app/`, dan seluruh data statis/konten berada di folder `content/`.

```text
my-portofolio-2026/
├── .nuxt/                  # Folder build otomatis Nuxt (jangan diedit langsung)
├── app/                    # Sumber utama aplikasi web (Nuxt 4 Application)
│   ├── assets/             # Berkas CSS global (`assets/css/main.css`)
│   ├── components/         # Komponen Vue yang reusable
│   │   ├── landing/        # Komponen khusus halaman utama (Hero, About, Experience, dll.)
│   │   ├── AppFooter.vue   # Komponen Footer global
│   │   ├── AppNavbar.vue   # Komponen Header/Navbar global dan responsif
│   │   ├── AvailabilityBadge.vue # Indikator status ketersediaan
│   │   ├── BlogCard.vue    # Kartu artikel blog reusable (compact & full)
│   │   ├── ColorModeButton.vue # Tombol toggle mode gelap/terang
│   │   ├── ProjectCard.vue # Kartu proyek reusable (aksesibel & deteksi GitHub/GitLab)
│   │   ├── RevealOnScroll.vue # Animasi scroll-reveal ringan berbasis IntersectionObserver
│   │   ├── SectionHeader.vue # Header section dengan CTA opsional
│   │   ├── SkillBadge.vue  # Lencana untuk menampilkan keahlian (skills)
│   │   └── SocialLinks.vue # Daftar tautan sosial dari app.config.ts
│   ├── composables/        # Composable reusable (usePageSeo, useBlogSearch, useJsonLd)
│   ├── layouts/            # Layout struktur halaman
│   │   └── default.vue     # Layout utama yang membungkus Navbar, konten, dan Footer
│   ├── pages/              # Halaman-halaman rute situs web (Page Routes)
│   │   ├── blog/           # Folder rute Blog
│   │   │   ├── [...slug].vue # Halaman detail artikel blog dinamis
│   │   │   └── index.vue   # Halaman daftar seluruh artikel blog
│   │   ├── projects/       # Folder rute Projects
│   │   │   ├── [slug].vue  # Halaman detail case-study proyek dinamis
│   │   │   └── index.vue   # Halaman daftar seluruh proyek
│   │   ├── about.vue       # Halaman profil lengkap ("About Me")
│   │   └── index.vue       # Halaman utama (Home Page)
│   ├── utils/              # Fungsi helper utilitas (clipboard, date, links, repo)
│   ├── app.config.ts       # Konfigurasi data personal, tema warna, dan tautan sosial
│   ├── app.vue             # Komponen root aplikasi
│   └── error.vue           # Halaman penanganan error kustom (404, 500, dll.)
├── content/                # Database file konten (Markdown & YAML)
│   ├── blog/               # Berkas tulisan/artikel blog (.md dengan frontmatter)
│   │   └── vibe-coding-era.md # Artikel mengenai era Vibe Coding
│   ├── projects/           # Berkas detail proyek (.yml)
│   │   ├── ai-personal-finance-tracker.yml # Detail data proyek FinTracker (AI Finance Tracker)
│   │   ├── alfaratha.yml   # Detail data proyek Alfaratha Store
│   │   ├── ikasda-madiun.yml # Detail data proyek IKASDA Madiun
│   │   ├── isr-upnyk.yml   # Detail data proyek ISR UPNYK
│   │   ├── mindlog-ai.yml  # Detail data proyek MindLog AI
│   │   ├── synarch-profile.yml # Detail data proyek Synarch Profile
│   │   ├── wazlink.yml     # Detail data proyek WazLink Admin
│   │   └── zoejeton.yml    # Detail data proyek Zoejeton
│   ├── about.yml           # Konten biografi dan daftar keahlian (skills)
│   ├── blog.yml            # Konfigurasi header dan tautan halaman blog
│   ├── index.yml           # Data lengkap halaman utama (Hero, Testimoni, FAQ)
│   └── projects.yml        # Konfigurasi header dan tautan halaman proyek
├── public/                 # Aset statis publik
│   ├── about/              # Foto biografi dan hobi (me.webp, coding.webp, hiking.webp)
│   ├── blog/               # Gambar sampul artikel blog
│   ├── hero/               # Gambar-gambar karusel hero marquee
│   ├── project/            # Gambar tangkapan layar proyek
│   ├── favicon.ico         # Favicon format ICO
│   ├── favicon.png         # Favicon format PNG
│   └── robots.txt          # File konfigurasi bot crawler (SEO)
├── scripts/                # Skrip otomatisasi pengembangan
│   └── optimize-images.mjs # Skrip kompresi & optimasi gambar otomatis menggunakan Sharp
├── server/                 # Endpoint server Nitro
│   ├── api/
│   │   └── chat.post.ts    # Endpoint AI chat portofolio (Gemini, rate-limited & scoped)
│   ├── routes/
│   │   └── sitemap.xml.ts  # Sitemap XML dinamis (halaman statis, proyek + artikel blog)
│   └── utils/
│       ├── portfolioContext.ts # Builder konteks portofolio & systemInstruction anti-injection
│       └── rateLimit.ts    # Sliding-window rate limiter per IP
├── .env.example            # Template env untuk NUXT_PUBLIC_SITE_URL & GEMINI_API_KEY
├── content.config.ts       # Definisi Zod schema untuk memvalidasi berkas di folder `content/`
├── eslint.config.mjs       # Konfigurasi ESLint untuk standarisasi penulisan kode
├── nuxt.config.ts          # Berkas konfigurasi utama Nuxt (modules, routing, css)
├── package.json            # Dependensi proyek dan skrip build/dev
└── tsconfig.json           # Konfigurasi TypeScript compiler
```

### Penjelasan Detail Komponen Utama:

1. **`app/app.config.ts`**: Ini adalah pusat data runtime aplikasi. Kamu dapat mengubah nama, peran, foto profil, tautan WhatsApp (`meetingLink`), email, serta akun media sosial di footer tanpa perlu mengubah kode komponen.
2. **`content.config.ts`**: Tempat mendefinisikan skema data untuk memastikan setiap file di folder `content/` memiliki format yang sesuai. Membantu menghindari error runtime akibat salah ketik pada properti konten.
3. **`app/pages/`**:
   - `index.vue` merakit komponen dari `app/components/landing/` secara modular.
   - `projects.vue` memuat seluruh data dari `content/projects/*.yml` secara dinamis.
   - `blog/index.vue` memuat daftar berkas Markdown di `content/blog/` dan mengurutkannya berdasarkan tanggal.
   - `blog/[...slug].vue` merender isi berkas Markdown artikel secara lengkap beserta elemen HTML/Markdown di dalamnya.

---

## 📂 Showcase Proyek (Projects)

Berikut adalah proyek-proyek utama yang terdaftar dalam portofolio ini:

1. **Alfaratha Store (2026)**
   - **Deskripsi**: Aplikasi web terpadu e-catalog dan workspace operasional toko kurma & oleh-oleh Haji/Umroh (POS Kasir, stok multi-varian, dashboard keuangan, CMS dinamis, export Excel, RBAC 3 role Supabase Realtime).
   - **Teknologi**: React 19, TypeScript, Vite, Supabase, Tailwind CSS
   - **Tautan**: [Demo](https://alfaratha-store.vercel.app) | [GitHub](https://github.com/Alifian-Zulfaani/alfaratha-store)

2. **WazLink Admin (2026)**
   - **Deskripsi**: Portal administrasi untuk manajemen pengguna dan verifikasi transaksi manual WazLink dengan server-side DataTable, verifikasi bukti transfer terautentikasi, export CSV, dan autentikasi JWT.
   - **Teknologi**: Vue 3, TypeScript, shadcn-vue, Express 5, Prisma
   - **Tautan**: [GitHub FE](https://github.com/Alifian-Zulfaani/wazlink-admin-fe) | [GitHub BE](https://github.com/Alifian-Zulfaani/wazlink-admin-be)

3. **FinTracker — AI Finance Tracker (2026)**
   - **Deskripsi**: Aplikasi pencatat dan asisten keuangan pribadi mobile-first dengan grafik arus kas 6 bulan, CRUD transaksi, prediksi kategori Auto AI, dan chat asisten FinAI berbasis Google Gemini.
   - **Teknologi**: Next.js 14, TypeScript, Express, Prisma, Gemini AI
   - **Tautan**: [Demo](https://ai-personal-finance-tracker-orpin.vercel.app) | [GitHub FE](https://github.com/Alifian-Zulfaani/AI-Personal-Finance-Tracker-FE) | [GitHub BE](https://github.com/Alifian-Zulfaani/AI-Personal-Finance-Tracker-BE)

4. **Synarch Profile (2026)**
   - **Deskripsi**: Website company profile PT Synarch Sistem Teknologi yang responsif, cepat, dan ramah SEO dengan halaman beranda, produk, paket harga, kontak, dan sitemap XML.
   - **Teknologi**: HTML5, CSS3, JavaScript, SEO
   - **Tautan**: [Demo](https://alifian-zulfaani.github.io/Synarch-Profile) | [GitHub](https://github.com/Alifian-Zulfaani/Synarch-Profile)

5. **MindLog AI (2026)**
   - **Deskripsi**: Jurnal harian cerdas berbasis AI untuk mencatat aktivitas harian, menganalisis mood otomatis, refleksi chat multi-turn, ringkasan laporan 30 hari dengan Google Gemini, dukungan PWA, serta autentikasi Password/Username & Magic Link.
   - **Teknologi**: Next.js 15, Tailwind CSS v4, Supabase, Drizzle ORM, Gemini AI
   - **Tautan**: [Demo](https://mind-log-ai.vercel.app) | [GitHub](https://github.com/Alifian-Zulfaani/MindLog-AI)

6. **Zoejeton (2026)**
   - **Deskripsi**: Platform undangan pernikahan digital premium dengan estetika desain neo-brutalist editorial yang clean, berani, dan berkelas. Dilengkapi live mockup interaktif, hitung mundur waktu nyata, preview tema Mobile/Desktop, dan sistem pricing rupiah.
   - **Teknologi**: React 19, Vite, Tailwind CSS, React Router
   - **Tautan**: [Demo](https://zoejeton-public.vercel.app) | [GitHub](https://github.com/Alifian-Zulfaani/zoejeton-public)

7. **IKASDA Madiun (2025)**
   - **Deskripsi**: Website portal resmi Ikatan Alumni SMA Negeri 2 Madiun. Menyediakan manajemen keanggotaan alumni, dokumentasi kegiatan, integrasi Google Drive, dan fitur interaktif komunitas.
   - **Teknologi**: Laravel 10, Tailwind CSS v3, Filament PHP v3, Livewire v3
   - **Tautan**: [Demo](https://ikasda-madiun.com) | [GitLab](https://gitlab.com/semesta.it/ikasda)

8. **ISR UPNYK (2024)**
   - **Deskripsi**: Website resmi UKM Interdisciplinary Scientific Research (ISR) Universitas Pembangunan Nasional Veteran Yogyakarta. Menyediakan manajemen keanggotaan UKM, dokumentasi kegiatan, integrasi Google Drive, dan fitur interaktif komunitas.
   - **Teknologi**: Laravel 10, Tailwind CSS v3, Filament PHP v3, Livewire v3
   - **Tautan**: [Demo](https://ukm-isr.kemahasiswaan.upnyk.ac.id) | [GitLab](https://gitlab.com/semesta.it/isr)

---

## 💼 Pengalaman Kerja (Work Experience)

- **Frontend Developer** di **Esoftdream Solusi Bisnis** (2025 - Present)
  - [Website Esoftdream](https://esoftdream.net)
- **Frontend Developer** di **PT Synarch Sistem Teknologi** (2025 - 2026)
  - [Website Synarch Digital](https://synarchdigital.com)
- **Full Stack Developer** di **Semesta IT** (2024 - 2026)
  - [Website Semesta IT](https://semesta-it.com)

---

## 🚀 Cara Menjalankan Project Secara Lokal

Ikuti langkah-langkah berikut untuk menjalankan project ini di komputer lokal Anda:

### 1. Prasyarat

Pastikan Anda sudah menginstal **Node.js** (versi rekomendasi: v18 ke atas) dan **NPM** atau Package Manager lainnya (seperti PNPM / Yarn / Bun).

### 2. Instal Dependensi

Jalankan perintah berikut di terminal untuk memasang seluruh library yang dibutuhkan:

```bash
npm install
```

### 3. Jalankan Mode Development

Mulai server lokal untuk mulai melakukan pengembangan:

```bash
npm run dev
```

Setelah berjalan, buka tautan `http://localhost:3000` di peramban (browser) Anda.

### 4. Build untuk Produksi

Untuk melakukan kompilasi proyek sebelum di-deploy ke hosting (seperti Vercel, Netlify, atau VPS):

```bash
npm run build
```

Setelah selesai di-build, Anda bisa mencobanya secara lokal dengan menjalankan:

```bash
npm run preview
```

### 5. Linter Check

Untuk memeriksa kualitas dan standarisasi kode:

```bash
# Cek kesalahan sintaks/linter
npm run lint

# Memperbaiki otomatis kesalahan linter yang terdeteksi
npm run lint:fix
```

---

## 📸 Optimasi Gambar Otomatis

Untuk menjaga performa loading yang cepat dan skor Lighthouse yang tinggi, proyek ini menyertakan skrip optimasi gambar menggunakan **Sharp**. Skrip ini akan mengonversi gambar di folder `public/` ke format **WebP** dengan penyesuaian ukuran maksimal secara otomatis.

Untuk menjalankannya:

```bash
node scripts/optimize-images.mjs
```

**Fungsi Skrip:**

- Mengompresi tangkapan layar proyek di `public/project/` (maks 800x800, kualitas 80%).
- Mengompresi aset gambar Marquee di `public/hero/` (maks 400x400, kualitas 75%).
- Mengompresi foto profil & galeri di `public/about/` (maks 800x800, kualitas 80%).
- Mengompresi gambar sampul artikel di `public/blog/` (maks 1200x800, kualitas 80%).

---

## ✏️ Cara Melakukan Kustomisasi Konten

Situs ini dibangun agar sangat mudah diperbarui kontennya tanpa harus menyentuh kode program Vue:

- **Mengubah Informasi Profil & Sosial Media**:
  Edit file `app/app.config.ts` pada objek `global` dan `footer.links` (seperti nama, role, WhatsApp link, email, dan akun media sosial).
- **Mengubah Halaman Utama (Hero, Pengalaman, Testimoni, FAQ)**:
  Buka file `content/index.yml` dan sesuaikan teks, urutan pengalaman kerja, testimoni, atau pertanyaan FAQ yang ingin ditampilkan.
- **Mengubah Biografi dan Skills**:
  Buka file `content/about.yml` untuk mengganti teks profil lengkap dan daftar keahlian (_skills_).
- **Menambah Proyek Baru**:
  Buat file YAML baru di dalam folder `content/projects/` (misalnya `proyek-baru.yml`) mengikuti format skema proyek yang didefinisikan di `content.config.ts`.
- **Menulis Artikel Blog**:
  Buat file Markdown `.md` baru di dalam folder `content/blog/` (misalnya `artikel-baru.md`). Di bagian paling atas file, sertakan konfigurasi frontmatter seperti berikut:

  ```markdown
  ---
  title: "Judul Artikel Menarik Anda"
  description: "Deskripsi singkat artikel untuk preview halaman."
  date: 2026-05-22
  minRead: 5
  image: "/path/ke/gambar-sampul.jpg"
  author:
    name: "Alifian Zulfaani"
    username: "alifianzulfaani"
    avatar:
      src: "/about/me.webp"
      alt: "Alifian Zulfaani"
  ---

  Tulis konten artikel Anda di sini menggunakan format Markdown biasa...
  ```

---

Crafted with Nuxt & ❤️ by [Alifian Zulfaani](https://github.com/Alifian-Zulfaani)
