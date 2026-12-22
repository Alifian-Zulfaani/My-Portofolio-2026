// ============================================================
// DATE UTILITY — Consistent date formatting across the app
// Auto-imported by Nuxt (app/utils/)
// ============================================================

export function formatDate(date: string | Date, locale: string = 'en-US'): string {
  return new Date(date).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
