// ============================================================
// USE NAV LINKS — Reactive localized navigation items
// Auto-imported by Nuxt (app/composables/)
// ============================================================

import type { NavigationMenuItem } from '@nuxt/ui'

export function useNavLinks() {
  const { t } = useLocale()

  return computed<NavigationMenuItem[]>(() => [{
    label: t.value.nav.home,
    icon: 'i-lucide-home',
    to: '/'
  }, {
    label: t.value.nav.about,
    icon: 'i-lucide-user',
    to: '/about'
  }, {
    label: t.value.nav.project,
    icon: 'i-lucide-folder',
    to: '/projects'
  }, {
    label: t.value.nav.blog,
    icon: 'i-lucide-file-text',
    to: '/blog'
  }])
}
