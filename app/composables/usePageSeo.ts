// ============================================================
// USE PAGE SEO — Shared SEO meta & canonical helper for pages
// Auto-imported by Nuxt (app/composables/)
// ============================================================

interface SeoPageInput {
  title?: string
  description?: string
  image?: string
  seo?: {
    title?: string
    description?: string
  }
}

export function usePageSeo(page: SeoPageInput | null | undefined) {
  const title = page?.seo?.title || page?.title
  const description = page?.seo?.description || page?.description
  const route = useRoute()
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || '').replace(/\/$/, '')

  const canonicalUrl = siteUrl ? `${siteUrl}${route.path}` : undefined
  const ogImage = page?.image
    ? (siteUrl && page.image.startsWith('/') ? `${siteUrl}${page.image}` : page.image)
    : (siteUrl ? `${siteUrl}/about/me.webp` : undefined)

  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description,
    ogUrl: canonicalUrl,
    ogImage
  })

  if (canonicalUrl) {
    useHead({
      link: [
        { key: 'canonical', rel: 'canonical', href: canonicalUrl }
      ]
    })
  }
}
