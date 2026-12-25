// ============================================================
// USE BLOG SEARCH — Locale-aware navigation & search loader
// Prerendered on server so client never downloads sqlite3.wasm on load
// Normalizes paths to /blog/<slug> so URLs stay identical across EN & ID
// ============================================================

import type { ContentNavigationItem } from '@nuxt/content'

export async function useBlogSearch() {
  const { locale } = useLocale()

  const [{ data: rawNavigation }, { data: rawFiles }] = await Promise.all([
    useAsyncData(
      'navigation',
      () => queryCollectionNavigation(locale.value === 'id' ? 'blog_id' : 'blog_en'),
      {
        default: () => [],
        watch: [locale]
      }
    ),
    useAsyncData(
      'search',
      () => queryCollectionSearchSections(locale.value === 'id' ? 'blog_id' : 'blog_en'),
      {
        default: () => [],
        watch: [locale]
      }
    )
  ])

  const normalizeNav = (items: ContentNavigationItem[]): ContentNavigationItem[] =>
    items.map(item => ({
      ...item,
      path: item.path ? item.path.replace(/^\/(en|id)\/blog/, '/blog') : item.path,
      children: item.children ? normalizeNav(item.children) : undefined
    }))

  const navigation = computed(() => normalizeNav(rawNavigation.value || []))
  const files = computed(() =>
    (rawFiles.value || []).map(section => ({
      ...section,
      id: section.id.replace(/^\/(en|id)\/blog/, '/blog')
    }))
  )

  return { navigation, files }
}
