// ============================================================
// SITEMAP.XML — Auto-includes static routes, projects & blog posts
// Reads from build-time virtual module #internal/portfolio-data
// (zero SQLite / better-sqlite3 runtime dependency on Vercel).
// ============================================================

import { portfolioData } from '#internal/portfolio-data'

interface SitemapEntry {
  loc: string
  lastmod?: string
  changefreq?: 'weekly' | 'monthly' | 'yearly'
  priority?: string
}

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const origin = (config.public.siteUrl || process.env.NUXT_PUBLIC_SITE_URL || getRequestURL(event).origin).replace(/\/$/, '')

  const { projects, blogs } = portfolioData.en

  const entries: SitemapEntry[] = [
    { loc: `${origin}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${origin}/about`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${origin}/projects`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${origin}/blog`, changefreq: 'weekly', priority: '0.8' },
    ...projects
      .filter(project => Boolean(project.slug))
      .map((project): SitemapEntry => ({
        loc: `${origin}/projects/${project.slug}`,
        changefreq: 'monthly',
        priority: '0.8'
      })),
    ...blogs
      .filter(post => Boolean(post.slug))
      .map((post): SitemapEntry => ({
        loc: `${origin}/blog/${post.slug}`,
        lastmod: post.date || undefined,
        changefreq: 'monthly',
        priority: '0.7'
      }))
  ]

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(entry => [
      '  <url>',
      `    <loc>${escapeXml(entry.loc)}</loc>`,
      entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
      entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : null,
      entry.priority ? `    <priority>${entry.priority}</priority>` : null,
      '  </url>'
    ].filter(Boolean).join('\n')),
    '</urlset>'
  ].join('\n')

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400')

  return xml
})
