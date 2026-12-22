<script setup lang="ts">
// ============================================================
// LANDING ABOUT — Compact text section (tanpa UPageSection)
// Dipakai side-by-side dengan Experience di homepage
// ============================================================

import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <RevealOnScroll>
    <div>
      <h2 class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl">
        {{ page.about.title }}
      </h2>
      <p class="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        {{ page.about.description }}
      </p>
    </div>
  </RevealOnScroll>
</template>
