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
    prerender: {
      routes: [
        '/'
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
