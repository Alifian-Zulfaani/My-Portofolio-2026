// ============================================================
// USE LOCALE — Lightweight, hydration-safe EN/ID i18n composable
// Default: English ('en') | Persisted via localStorage + cookie
// Safe on both SSR and statically prerendered deployments (zero mismatch)
// ============================================================

import { en, type Messages } from '~/locales/en'
import { id } from '~/locales/id'

export type Locale = 'en' | 'id'

const STORAGE_KEY = 'portfolio-locale'
const dictionaries: Record<Locale, Messages> = { en, id }

export function useLocale() {
  const locale = useState<Locale>(STORAGE_KEY, () => 'en')

  const t = computed<Messages>(() => dictionaries[locale.value])
  const dateLocale = computed(() => t.value.locale.dateLocale)
  const htmlLang = computed(() => t.value.locale.htmlLang)

  const persistLocale = (next: Locale) => {
    if (!import.meta.client) return
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage quota/privacy errors
    }
    document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`
  }

  const setLocale = async (next: Locale) => {
    if (locale.value === next) return
    locale.value = next
    persistLocale(next)
    if (import.meta.client) {
      await refreshNuxtData()
    }
  }

  const toggleLocale = () => {
    setLocale(locale.value === 'en' ? 'id' : 'en')
  }

  const initLocale = async () => {
    if (!import.meta.client) return
    let saved: string | null = null
    try {
      saved = localStorage.getItem(STORAGE_KEY)
    } catch {
      saved = null
    }
    if (!saved) {
      const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${STORAGE_KEY}=(en|id)`))
      saved = match?.[1] ?? null
    }
    if ((saved === 'id' || saved === 'en') && saved !== locale.value) {
      locale.value = saved
      await refreshNuxtData()
    }
  }

  return {
    locale: computed<Locale>(() => locale.value),
    t,
    dateLocale,
    htmlLang,
    setLocale,
    toggleLocale,
    initLocale
  }
}
