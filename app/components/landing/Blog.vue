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
      :title="page.blog?.title || 'Latest Articles'"
      :description="page.blog?.description"
      action-to="/blog"
      action-label="All Articles"
    />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <RevealOnScroll
        v-for="(post, index) in posts"
        :key="post.path"
        :delay="80 * index"
      >
        <BlogCard
          :post="post"
          heading-tag="h3"
          variant="compact"
        />
      </RevealOnScroll>
    </div>
  </div>
</template>
