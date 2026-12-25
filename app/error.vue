<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true
  }
})

const { t, htmlLang } = useLocale()
const navLinks = useNavLinks()

useHead(() => ({
  htmlAttrs: {
    lang: htmlLang.value
  }
}))

useSeoMeta({
  title: () => t.value.error.title,
  description: () => t.value.error.description
})

const { navigation, files } = await useBlogSearch()
</script>

<template>
  <UApp>
    <AppNavbar :links="navLinks" />

    <UMain>
      <UContainer>
        <UPage>
          <UError :error="error" />
        </UPage>
      </UContainer>
    </UMain>

    <AppFooter />

    <AppSearch
      :files="files"
      :navigation="navigation"
      :links="navLinks"
    />
  </UApp>
</template>
