<script setup lang="ts">
// ============================================================
// LANDING BLOG — 3-column card grid preview
// Memakai SectionHeader + BlogCard yang reusable
// ============================================================

import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { data: posts } = await useAsyncData('index-blogs', () =>
  queryCollection('blog').order('date', 'DESC').limit(3).all()
)
if (!posts.value) {
  throw createError({ statusCode: 404, statusMessage: 'Blog posts not found', fatal: true })
}
</script>

<template>
  <div>
    <SectionHeader
      :title="page.blog.title"
      :description="page.blog.description"
      action-to="/blog"
      action-label="All Articles"
    />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <Motion
        v-for="(post, index) in posts"
        :key="post.path"
        :initial="{ opacity: 0, transform: 'translateY(20px)' }"
        :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ delay: 0.1 * index, duration: 0.4 }"
        :in-view-options="{ once: true }"
      >
        <BlogCard
          :post="post"
          heading-tag="h3"
          variant="compact"
        />
      </Motion>
    </div>
  </div>
</template>
