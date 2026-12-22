// ============================================================
// USE BLOG SEARCH — Shared navigation & search loader
// Prerendered on server so client never downloads sqlite3.wasm on load
// Used in: app.vue, error.vue
// ============================================================

export async function useBlogSearch() {
  const [{ data: navigation }, { data: files }] = await Promise.all([
    useAsyncData(
      'navigation',
      () => queryCollectionNavigation('blog'),
      {
        default: () => []
      }
    ),
    useAsyncData(
      'search',
      () => queryCollectionSearchSections('blog'),
      {
        default: () => []
      }
    )
  ])

  return { navigation, files }
}
