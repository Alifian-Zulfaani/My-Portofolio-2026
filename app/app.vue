<script setup lang="ts">
// ============================================================
// APP.VUE — Entry point utama (locale-aware EN/ID, default EN)
// ============================================================

const colorMode = useColorMode()
const { t, htmlLang, initLocale } = useLocale()
const navLinks = useNavLinks()

onMounted(() => {
  initLocale()
})

const color = computed(() =>
  colorMode.value === 'dark' ? '#0f172a' : 'white'
)

useHead(() => ({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color.value }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: htmlLang.value
  }
}))

useSeoMeta({
  titleTemplate: (title) => {
    if (!title) return t.value.seo.defaultTitle
    return title.includes(t.value.seo.titleSuffix)
      ? title
      : `${title} - ${t.value.seo.titleSuffix}`
  },
  ogImage: '/about/me.webp',
  twitterCard: 'summary_large_image'
})

const { navigation, files } = await useBlogSearch()

provide('navigation', navigation)
</script>

<template>
  <UApp>
    <NuxtLayout>
      <UMain class="relative">
        <NuxtPage />
      </UMain>
    </NuxtLayout>

    <!-- Command palette search (Ctrl+K, loaded on demand) -->
    <AppSearch
      :files="files"
      :navigation="navigation"
      :links="navLinks"
    />

    <!-- Floating scroll-to-top button (stacks cleanly above AI chat) -->
    <ScrollToTop />

    <!-- Floating portfolio-scoped AI chat assistant -->
    <PortfolioChatWidget />
  </UApp>
</template>
