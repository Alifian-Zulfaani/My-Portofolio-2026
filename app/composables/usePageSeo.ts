// ============================================================
// USE PAGE SEO — Reactive SEO meta & canonical helper for pages
// Auto-imported by Nuxt (app/composables/)
// ============================================================

import type { MaybeRefOrGetter } from 'vue'

interface SeoPageInput {
  title?: string
  description?: string
  image?: string
  seo?: {
    title?: string
    description?: string
  }
}

export function usePageSeo(pageInput: MaybeRefOrGetter<SeoPageInput | null | undefined>) {
  const route = useRoute()
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || '').replace(/\/$/, '')

  const page = computed(() => toValue(pageInput))
  const title = computed(() => page.value?.seo?.title || page.value?.title)
  const description = computed(() => page.value?.seo?.description || page.value?.description)
  const canonicalUrl = computed(() => siteUrl ? `${siteUrl}${route.path}` : undefined)
  const ogImage = computed(() => {
    const img = page.value?.image
    if (img) return siteUrl && img.startsWith('/') ? `${siteUrl}${img}` : img
    return siteUrl ? `${siteUrl}/about/me.webp` : undefined
  })

  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description,
    ogUrl: canonicalUrl,
    ogImage
  })

  useHead(() => ({
    link: canonicalUrl.value
      ? [{ key: 'canonical', rel: 'canonical', href: canonicalUrl.value }]
      : []
  }))
}
