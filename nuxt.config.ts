import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parse as parseYaml } from 'yaml'

const toIsoDateString = (value: unknown): string => {
  if (!value) return ''
  const parsed = value instanceof Date ? value : new Date(String(value))
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().split('T')[0] || ''
}

const parseFrontmatter = (markdown: string): Record<string, unknown> => {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!match?.[1]) return {}
  return (parseYaml(match[1]) as Record<string, unknown>) || {}
}

// Build-time snapshot of content/{en,id} so server routes (/api/chat, /sitemap.xml)
// never depend on better-sqlite3 / native SQLite addons inside Vercel serverless.
const loadLocalePortfolioData = (lang: 'en' | 'id') => {
  const baseDir = resolve(process.cwd(), 'content', lang)
  const readYamlFile = (filePath: string): Record<string, unknown> => {
    if (!existsSync(filePath)) return {}
    return (parseYaml(readFileSync(filePath, 'utf8')) as Record<string, unknown>) || {}
  }

  const indexDoc = readYamlFile(resolve(baseDir, 'index.yml'))
  const aboutDoc = readYamlFile(resolve(baseDir, 'about.yml'))

  const projectsDir = resolve(baseDir, 'projects')
  const projects = existsSync(projectsDir)
    ? readdirSync(projectsDir)
        .filter(file => /\.(yml|yaml)$/i.test(file))
        .map((file) => {
          const doc = readYamlFile(resolve(projectsDir, file))
          const slug = file.replace(/\.(yml|yaml)$/i, '')
          const features = Array.isArray(doc.features)
            ? doc.features.map(f => String((f as Record<string, unknown>)?.title || '')).filter(Boolean)
            : []
          const repos = Array.isArray(doc.repos)
            ? doc.repos
                .map(r => ({
                  label: String((r as Record<string, unknown>)?.label || ''),
                  url: String((r as Record<string, unknown>)?.url || '')
                }))
                .filter(r => r.label && r.url)
            : undefined
          return {
            slug,
            title: String(doc.title || slug),
            description: String(doc.description || ''),
            date: String(doc.date || ''),
            order: typeof doc.order === 'number' ? doc.order : 999,
            status: doc.status ? String(doc.status) : undefined,
            role: doc.role ? String(doc.role) : undefined,
            demoUrl: doc.demoUrl ? String(doc.demoUrl) : undefined,
            url: doc.url ? String(doc.url) : undefined,
            github: doc.github ? String(doc.github) : undefined,
            repos,
            tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
            features
          }
        })
        .sort((a, b) => a.order - b.order)
    : []

  const blogDir = resolve(baseDir, 'blog')
  const blogs = existsSync(blogDir)
    ? readdirSync(blogDir)
        .filter(file => /\.md$/i.test(file))
        .map((file) => {
          const fm = parseFrontmatter(readFileSync(resolve(blogDir, file), 'utf8'))
          const slug = file.replace(/\.md$/i, '')
          return {
            slug,
            title: String(fm.title || slug),
            description: String(fm.description || ''),
            date: toIsoDateString(fm.date)
          }
        })
        .sort((a, b) => b.date.localeCompare(a.date))
    : []

  const about = (indexDoc.about as Record<string, unknown>) || {}
  const experienceBlock = (indexDoc.experience as Record<string, unknown>) || {}
  const experience = Array.isArray(experienceBlock.items)
    ? experienceBlock.items.map((item) => {
        const exp = (item as Record<string, unknown>) || {}
        const company = (exp.company as Record<string, unknown>) || {}
        return {
          date: String(exp.date || ''),
          position: String(exp.position || ''),
          company: {
            name: String(company.name || ''),
            url: String(company.url || '')
          }
        }
      })
    : []

  const faqBlock = (indexDoc.faq as Record<string, unknown>) || {}
  const faq = Array.isArray(faqBlock.categories)
    ? faqBlock.categories.flatMap((cat) => {
        const questions = (cat as Record<string, unknown>)?.questions
        if (!Array.isArray(questions)) return []
        return questions.map((q) => {
          const item = (q as Record<string, unknown>) || {}
          return {
            label: String(item.label || ''),
            content: String(item.content || '').trim().replace(/\s+/g, ' ')
          }
        })
      })
    : []

  return {
    summary: String(about.description || '').trim(),
    skills: Array.isArray(aboutDoc.skills) ? aboutDoc.skills.map(String) : [],
    experience,
    projects,
    blogs,
    faq
  }
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  compatibilityDate: '2024-11-01',

  // Use Node 22 built-in node:sqlite instead of better-sqlite3 native C++ addon
  // so Vercel serverless functions never crash with ERR_DLOPEN_FAILED / HTTP 500.
  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },

  // ============================================================
  // RUNTIME CONFIG — Set NUXT_PUBLIC_SITE_URL in production env
  // Used for canonical URLs, absolute OG images, JSON-LD & sitemap.xml
  // ============================================================
  runtimeConfig: {
    geminiApiKey: process.env.GEMINI_API_KEY || '',
    geminiChatModel: process.env.GEMINI_CHAT_MODEL || 'gemini-2.5-flash',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || ''
    }
  },

  // ============================================================
  // IMAGE OPTIMIZATION — @nuxt/image config
  // ============================================================
  image: {
    quality: 75,
    format: ['webp'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280
    }
  },

  // ============================================================
  // BUILD OPTIMIZATION
  // ============================================================
  nitro: {
    virtual: {
      '#internal/portfolio-data': () => {
        const data = {
          en: loadLocalePortfolioData('en'),
          id: loadLocalePortfolioData('id')
        }
        return `export const portfolioData = ${JSON.stringify(data)}\n`
      }
    },
    prerender: {
      routes: [
        '/',
        '/sitemap.xml'
      ],
      crawlLinks: true
    },
    compressPublicAssets: true
  },

  // Disable sourcemaps in production to save memory during build.
  // Note: disabling client sourcemaps may trigger "Missing source maps" info in Lighthouse;
  // switch client to 'hidden' only if you upload sourcemaps to an error tracker.
  sourcemap: {
    server: false,
    client: false
  },

  experimental: {
    // Enable payload extraction only in production/prerender builds so dev mode
    // never serves a stale .nuxt/cache/nuxt/payload across content/schema edits.
    payloadExtraction: process.env.NODE_ENV === 'production'
  },

  // ============================================================
  // ROUTE RULES — Caching for static assets & security headers
  // ============================================================
  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin'
      }
    },
    '/_nuxt/**': {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/_fonts/**': {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/_ipx/**': {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/about/**': {
      headers: {
        'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400'
      }
    },
    '/hero/**': {
      headers: {
        'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400'
      }
    },
    '/project/**': {
      headers: {
        'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400'
      }
    },
    '/favicon.ico': {
      headers: {
        'Cache-Control': 'public, max-age=604800'
      }
    },
    '/favicon.png': {
      headers: {
        'Cache-Control': 'public, max-age=604800'
      }
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
