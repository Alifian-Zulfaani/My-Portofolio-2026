// ============================================================
// DYNAMIC SITEMAP.XML — Auto-includes static routes, projects & blog posts
// Uses NUXT_PUBLIC_SITE_URL when set, otherwise falls back to request origin
// ============================================================

import { queryCollection } from '@nuxt/content/server'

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

const toIsoDate = (date?: string | Date) => {
  if (!date) return undefined
  const parsed = new Date(date)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().split('T')[0]
}

const getSlug = (item: { stem?: string, id?: string }) =>
  (item.stem || item.id || '')
    .replace(/^projects\//, '')
    .replace(/\.(yml|yaml)$/, '')
    .split('/')
    .pop() || ''

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const origin = (config.public.siteUrl || getRequestURL(event).origin).replace(/\/$/, '')

  const [posts, projects] = await Promise.all([
    queryCollection(event, 'blog').order('date', 'DESC').all(),
    queryCollection(event, 'projects').all()
  ])

  const entries: SitemapEntry[] = [
    { loc: `${origin}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${origin}/about`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${origin}/projects`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${origin}/blog`, changefreq: 'weekly', priority: '0.8' },
    ...projects
      .map(project => getSlug(project))
      .filter(Boolean)
      .map((slug): SitemapEntry => ({
        loc: `${origin}/projects/${slug}`,
        changefreq: 'monthly',
        priority: '0.8'
      })),
    ...posts.map((post): SitemapEntry => ({
      loc: `${origin}${post.path}`,
      lastmod: toIsoDate(post.date),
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
