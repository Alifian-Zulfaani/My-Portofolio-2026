<script setup lang="ts">
// ============================================================
// BLOG CARD — Reusable, locale-aware article preview card
// Normalizes links to /blog/<slug> across both EN & ID collections
// ============================================================

import type { Blog_enCollectionItem, Blog_idCollectionItem } from '@nuxt/content'

type BlogItem = Blog_enCollectionItem | Blog_idCollectionItem

const props = withDefaults(defineProps<{
  post: BlogItem
  headingTag?: 'h2' | 'h3'
  variant?: 'compact' | 'full'
}>(), {
  headingTag: 'h3',
  variant: 'compact'
})

const { t, dateLocale } = useLocale()
const isFull = computed(() => props.variant === 'full')
const postPath = computed(() => getBlogPath(props.post))
</script>

<template>
  <NuxtLink
    :to="postPath"
    class="group flex h-full flex-col overflow-hidden rounded-xl border border-default bg-elevated/40 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
  >
    <!-- Image -->
    <div class="overflow-hidden aspect-video shrink-0">
      <NuxtImg
        :src="post.image"
        :alt="post.title"
        width="600"
        height="338"
        sizes="380px sm:340px lg:380px"
        format="webp"
        :quality="75"
        loading="lazy"
        decoding="async"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <!-- Content -->
    <div
      class="flex flex-1 flex-col"
      :class="isFull ? 'p-5' : 'p-4'"
    >
      <div
        class="flex items-center gap-2 text-muted"
        :class="isFull ? 'text-xs mb-3' : 'text-[11px] mb-1.5'"
      >
        <span v-if="post.date">
          {{ formatDate(post.date, dateLocale) }}
        </span>
        <span v-if="post.minRead">• {{ t.blog.minRead(post.minRead) }}</span>
      </div>

      <component
        :is="headingTag"
        class="font-semibold text-highlighted group-hover:text-primary transition-colors line-clamp-2"
        :class="isFull ? '' : 'text-sm min-h-[2.5rem]'"
      >
        {{ post.title }}
      </component>

      <p
        class="text-muted line-clamp-2"
        :class="isFull ? 'mt-2 text-sm flex-1' : 'mt-1.5 text-xs'"
      >
        {{ post.description }}
      </p>

      <div
        v-if="isFull"
        class="mt-4 flex items-center text-sm text-primary"
      >
        <span>{{ t.blog.readArticle }}</span>
        <UIcon
          name="i-lucide-arrow-right"
          class="size-4 ml-1 transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
        />
      </div>
    </div>
  </NuxtLink>
</template>
