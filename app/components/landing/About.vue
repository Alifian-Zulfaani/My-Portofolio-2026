<script setup lang="ts">
// ============================================================
// LANDING ABOUT — Compact text section (tanpa UPageSection)
// Dipakai side-by-side dengan Experience di homepage
// ============================================================

import type { Index_enCollectionItem, Index_idCollectionItem } from '@nuxt/content'

defineProps<{
  page: Index_enCollectionItem | Index_idCollectionItem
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
