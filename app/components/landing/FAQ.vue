<script setup lang="ts">
// ============================================================
// LANDING FAQ — Flat accordion (tanpa UPageSection)
// ============================================================

import type { Index_enCollectionItem, Index_idCollectionItem } from '@nuxt/content'

const props = defineProps<{
  page: Index_enCollectionItem | Index_idCollectionItem
}>()

// Flatten semua FAQ dari semua kategori jadi satu list
const allQuestions = computed(() => {
  return props.page.faq?.categories.flatMap(cat => cat.questions) || []
})
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <RevealOnScroll class="text-center mb-6">
      <h2 class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl">
        {{ page.faq.title }}
      </h2>
      <p class="mt-1 text-sm text-muted">
        {{ page.faq.description }}
      </p>
    </RevealOnScroll>

    <RevealOnScroll :delay="150">
      <UAccordion
        trailing-icon="lucide:plus"
        :items="allQuestions"
        :ui="{
          item: 'border-none',
          trigger: 'mb-2 border-0 group px-4 py-3 rounded-lg bg-elevated/50 hover:bg-elevated/80 text-sm transition-colors',
          trailingIcon: 'group-data-[state=closed]:rotate-0 group-data-[state=open]:rotate-135 text-sm text-muted transition-transform'
        }"
      >
        <template #body="{ item }">
          <p class="px-4 pb-2 text-sm text-muted leading-relaxed">
            {{ item.content }}
          </p>
        </template>
      </UAccordion>
    </RevealOnScroll>
  </div>
</template>
