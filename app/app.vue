<script setup lang="ts">
// ============================================================
// APP.VUE — Entry point utama
// Setup: SEO global, color mode, navigation data, search
// Pattern sama persis dengan source — useAsyncData + queryCollection
// ============================================================

const colorMode = useColorMode();

const color = computed(() =>
  colorMode.value === "dark" ? "#0f172a" : "white",
);

useHead({
  meta: [
    { charset: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { key: "theme-color", name: "theme-color", content: color },
  ],
  link: [
    { rel: "icon", type: "image/x-icon", href: "/favicon.ico" }
  ],
  htmlAttrs: {
    lang: "en",
  },
});

useSeoMeta({
  titleTemplate: (title) => {
    if (!title) return "Alifian Zulfaani - Full Stack Developer";
    return title.includes("Alifian Zulfaani")
      ? title
      : `${title} - Alifian Zulfaani`;
  },
  ogImage: "/about/me.webp",
  twitterCard: "summary_large_image",
});

const { navigation, files } = await useBlogSearch();

provide("navigation", navigation);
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
  </UApp>
</template>
