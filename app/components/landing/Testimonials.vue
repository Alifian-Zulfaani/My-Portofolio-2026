<script setup lang="ts">
// ============================================================
// LANDING TESTIMONIALS — Bento grid (tanpa UPageSection)
// ============================================================

import type { Index_enCollectionItem, Index_idCollectionItem } from "@nuxt/content";

defineProps<{
  page: Index_enCollectionItem | Index_idCollectionItem;
}>();

const { t } = useLocale();
</script>

<template>
  <div v-if="page.testimonials?.length">
    <RevealOnScroll>
      <h2
        class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl mb-6"
      >
        {{ t.sections.whatPeopleSay }}
      </h2>
    </RevealOnScroll>

    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      <RevealOnScroll
        v-for="(testimonial, index) in page.testimonials"
        :key="index"
        :delay="80 * index"
        class="rounded-xl border border-default bg-elevated/40 p-5 transition-all duration-300 hover:border-primary/20 hover:bg-elevated/60"
        :class="{ 'lg:col-span-2': index === 0 }"
      >
        <!-- Quote icon -->
        <UIcon name="i-lucide-quote" class="size-6 text-primary/30 mb-3" />

        <!-- Quote text -->
        <p class="text-sm leading-relaxed text-muted italic">
          "{{ testimonial.quote }}"
        </p>

        <!-- Author -->
        <div class="mt-4 flex items-center gap-3">
          <UAvatar
            v-if="testimonial.author.avatar"
            :src="testimonial.author.avatar.src"
            :alt="testimonial.author.name"
            size="sm"
          />
          <div>
            <p class="text-sm font-semibold text-highlighted">
              {{ testimonial.author.name }}
            </p>
            <p class="text-xs text-muted">
              {{ testimonial.author.description }}
            </p>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  </div>
</template>
