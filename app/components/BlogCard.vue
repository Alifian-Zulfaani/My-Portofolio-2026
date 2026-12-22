<script setup lang="ts">
// ============================================================
// BLOG CARD — Reusable article preview card
// Used in: LandingBlog (compact), /blog page (full)
// ============================================================

import type { BlogCollectionItem } from '@nuxt/content'

const props = withDefaults(defineProps<{
  post: BlogCollectionItem
  headingTag?: 'h2' | 'h3'
  variant?: 'compact' | 'full'
}>(), {
  headingTag: 'h3',
  variant: 'compact'
})

const isFull = computed(() => props.variant === 'full')
</script>

<template>
  <NuxtLink
    :to="post.path"
    class="group overflow-hidden rounded-xl border border-default bg-elevated/40 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
    :class="isFull ? 'flex flex-col h-full' : 'block'"
  >
    <!-- Image -->
    <div class="overflow-hidden aspect-video">
      <NuxtImg
        :src="post.image"
        :alt="post.title"
        width="600"
        height="338"
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px"
        format="webp"
        loading="lazy"
        decoding="async"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <!-- Content -->
    <div :class="isFull ? 'flex flex-1 flex-col p-5' : 'p-4'">
      <div
        class="flex items-center gap-2 text-muted"
        :class="isFull ? 'text-xs mb-3' : 'text-[11px] mb-1.5'"
      >
        <span v-if="post.date">
          {{ formatDate(post.date) }}
        </span>
        <span v-if="post.minRead">• {{ post.minRead }} min read</span>
      </div>

      <component
        :is="headingTag"
        class="font-semibold text-highlighted group-hover:text-primary transition-colors line-clamp-2"
        :class="isFull ? '' : 'text-sm'"
      >
        {{ post.title }}
      </component>

      <p
        class="text-muted line-clamp-2"
        :class="isFull ? 'mt-2 text-sm flex-1' : 'mt-1 text-xs'"
      >
        {{ post.description }}
      </p>

      <div
        v-if="isFull"
        class="mt-4 flex items-center text-sm text-primary"
      >
        <span>Read article</span>
        <UIcon
          name="i-lucide-arrow-right"
          class="size-4 ml-1 transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
        />
      </div>
    </div>
  </NuxtLink>
</template>
