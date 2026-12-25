// ============================================================
// INDONESIAN LOCALE DICTIONARY
// Typed against Messages from en.ts so keys stay in sync
// ============================================================

import type { Messages } from './en'

export const id: Messages = {
  locale: {
    code: 'id' as const,
    htmlLang: 'id',
    dateLocale: 'id-ID',
    switcherLabel: 'Ganti bahasa'
  },
  nav: {
    home: 'Beranda',
    about: 'Tentang',
    project: 'Proyek',
    blog: 'Blog',
    mainAria: 'Navigasi utama',
    mobileAria: 'Navigasi mobile',
    quickLinksAria: 'Tautan cepat',
    toggleMenu: 'Buka/tutup menu'
  },
  theme: {
    switchTo: (mode: string) => `Ganti ke mode ${mode === 'dark' ? 'gelap' : 'terang'}`
  },
  availability: {
    available: 'Tersedia untuk proyek',
    unavailable: 'Sedang tidak tersedia'
  },
  footer: {
    tagline: 'Membangun pengalaman web yang bersih, modern, dan cepat dengan ketelitian dan semangat.',
    quickLinks: 'Tautan Cepat',
    connect: 'Terhubung',
    credits: (year: number) => `Dibuat dengan Nuxt & ❤️ • © ${year} Alifian Zulfaani`
  },
  sections: {
    viewAll: 'Lihat Semua',
    allArticles: 'Semua Artikel',
    whatPeopleSay: 'Kata Mereka'
  },
  projects: {
    detail: 'Detail',
    viewDetail: 'Lihat Detail',
    demo: 'Demo',
    noDemo: 'Tanpa Demo',
    demoUnavailable: 'Demo belum tersedia',
    liveDemo: 'Live Demo',
    accessLiveDemo: 'Akses Live Demo',
    backToProjects: 'Kembali ke Proyek',
    overview: 'Tentang Proyek',
    features: 'Fitur Utama',
    architecture: 'Arsitektur & Sorotan Teknis',
    info: 'Informasi Proyek',
    year: 'Tahun',
    role: 'Peran',
    status: 'Status',
    category: 'Kategori',
    techStack: 'Tech Stack',
    prevProject: 'Proyek Sebelumnya',
    nextProject: 'Proyek Berikutnya',
    navAria: 'Navigasi proyek',
    sourceCode: 'Source Code',
    statuses: {
      live: 'Live',
      production: 'Produksi',
      completed: 'Selesai',
      development: 'Pengembangan'
    }
  },
  blog: {
    readArticle: 'Baca artikel',
    backToBlog: 'Kembali ke Blog',
    minRead: (min: number) => `${min} menit baca`,
    minReadUpper: (min: number) => `${min} MENIT BACA`,
    copyLink: 'Salin tautan',
    linkCopied: 'Tautan artikel berhasil disalin',
    navAria: 'Navigasi artikel'
  },
  about: {
    getInTouch: 'Hubungi saya',
    whatsapp: 'WhatsApp',
    skills: 'Keahlian',
    gallery: 'Galeri',
    stats: {
      projects: 'Proyek',
      articles: 'Artikel',
      skills: 'Keahlian'
    }
  },
  clipboard: {
    defaultSuccess: 'Berhasil disalin ke clipboard',
    unsupported: 'Clipboard tidak didukung di browser ini',
    failed: 'Gagal menyalin ke clipboard'
  },
  seo: {
    defaultTitle: 'Alifian Zulfaani - Full Stack Developer',
    titleSuffix: 'Alifian Zulfaani'
  },
  error: {
    title: 'Halaman tidak ditemukan',
    description: 'Maaf, halaman yang kamu cari tidak ditemukan.'
  }
}
