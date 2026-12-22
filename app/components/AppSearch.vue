<script setup lang="ts">
// ============================================================
// APP SEARCH — On-demand command palette (Ctrl+K / Cmd+K)
// Lazy-loads UContentSearch & fuse.js ONLY when user triggers search
// Saves ~100 KB unused JS on initial page load
// ============================================================

import type { ContentNavigationItem } from '@nuxt/content'
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  navigation: ContentNavigationItem[]
  files: Array<{
    id: string
    title: string
    titles: string[]
    level: number
    content: string
  }>
  links: NavigationMenuItem[]
}>()

const hasOpened = ref(false)
const isOpen = ref(false)

const openSearch = () => {
  hasOpened.value = true
  isOpen.value = true
}

const onKeydown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (isOpen.value) {
      isOpen.value = false
    } else {
      openSearch()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <ClientOnly>
    <LazyUContentSearch
      v-if="hasOpened"
      v-model:open="isOpen"
      :files="files"
      :navigation="navigation"
      :links="links"
      :fuse="{ resultLimit: 42 }"
    />
  </ClientOnly>
</template>
