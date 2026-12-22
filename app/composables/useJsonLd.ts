// ============================================================
// USE JSON-LD — Reusable structured data (Schema.org) helper
// Auto-imported by Nuxt (app/composables/)
// ============================================================

export function useJsonLd(key: string, schema: Record<string, unknown>) {
  useHead({
    script: [
      {
        key: `json-ld-${key}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema)
      }
    ]
  })
}
