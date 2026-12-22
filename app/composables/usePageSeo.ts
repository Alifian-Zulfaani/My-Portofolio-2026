// ============================================================
// USE PAGE SEO — Shared SEO meta helper for pages
// Auto-imported by Nuxt (app/composables/)
// ============================================================

interface SeoPageInput {
  title?: string
  description?: string
  seo?: {
    title?: string
    description?: string
  }
}

export function usePageSeo(page: SeoPageInput | null | undefined) {
  const title = page?.seo?.title || page?.title
  const description = page?.seo?.description || page?.description

  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description
  })
}
