// ============================================================
// ENGLISH LOCALE DICTIONARY (DEFAULT)
// Single source of truth for UI labels & TypeScript Messages type
// ============================================================

export const en = {
  locale: {
    code: 'en' as const,
    htmlLang: 'en',
    dateLocale: 'en-US',
    switcherLabel: 'Switch language'
  },
  nav: {
    home: 'Home',
    about: 'About',
    project: 'Project',
    blog: 'Blog',
    mainAria: 'Main navigation',
    mobileAria: 'Mobile navigation',
    quickLinksAria: 'Quick links',
    toggleMenu: 'Toggle menu'
  },
  theme: {
    switchTo: (mode: string) => `Switch to ${mode} mode`
  },
  availability: {
    available: 'Available for hire',
    unavailable: 'Not available'
  },
  footer: {
    tagline: 'Building clean, modern, and performant web experiences with passion and precision.',
    quickLinks: 'Quick Links',
    connect: 'Connect',
    credits: (year: number) => `Crafted with Nuxt & ❤️ • © ${year} Alifian Zulfaani`
  },
  sections: {
    viewAll: 'View All',
    allArticles: 'All Articles',
    whatPeopleSay: 'What People Say'
  },
  projects: {
    detail: 'Detail',
    viewDetail: 'View Details',
    demo: 'Demo',
    noDemo: 'No Demo',
    demoUnavailable: 'Demo not available yet',
    liveDemo: 'Live Demo',
    accessLiveDemo: 'Open Live Demo',
    backToProjects: 'Back to Projects',
    overview: 'About This Project',
    features: 'Key Features',
    architecture: 'Architecture & Technical Highlights',
    info: 'Project Info',
    year: 'Year',
    role: 'Role',
    status: 'Status',
    category: 'Category',
    techStack: 'Tech Stack',
    prevProject: 'Previous Project',
    nextProject: 'Next Project',
    navAria: 'Project navigation',
    sourceCode: 'Source Code',
    statuses: {
      live: 'Live',
      production: 'Production',
      completed: 'Completed',
      development: 'Development'
    }
  },
  blog: {
    readArticle: 'Read article',
    backToBlog: 'Back to Blog',
    minRead: (min: number) => `${min} min read`,
    minReadUpper: (min: number) => `${min} MIN READ`,
    copyLink: 'Copy link',
    linkCopied: 'Article link copied to clipboard',
    navAria: 'Article navigation'
  },
  about: {
    getInTouch: 'Get in touch',
    whatsapp: 'WhatsApp',
    skills: 'Skills',
    gallery: 'Gallery',
    stats: {
      projects: 'Projects',
      articles: 'Articles',
      skills: 'Skills'
    }
  },
  clipboard: {
    defaultSuccess: 'Copied to clipboard',
    unsupported: 'Clipboard is not supported in this browser',
    failed: 'Failed to copy to clipboard'
  },
  seo: {
    defaultTitle: 'Alifian Zulfaani - Full Stack Developer',
    titleSuffix: 'Alifian Zulfaani'
  },
  error: {
    title: 'Page not found',
    description: 'We are sorry but this page could not be found.'
  }
}

export type Messages = typeof en
