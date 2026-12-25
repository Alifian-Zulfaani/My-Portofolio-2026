<script setup lang="ts">
// ============================================================
// LANDING BLOG — 3-column card grid preview (locale-aware)
// ============================================================

import type { Index_enCollectionItem, Index_idCollectionItem } from '@nuxt/content'

defineProps<{
  page: Index_enCollectionItem | Index_idCollectionItem
}>()

const { locale, t } = useLocale()

const { data: posts } = await useAsyncData(
  'index-blogs',
  () => queryCollection(locale.value === 'id' ? 'blog_id' : 'blog_en').order('date', 'DESC').limit(3).all(),
  { watch: [locale], default: () => [] }
)
</script>

<template>
  <div>
    <SectionHeader
      :title="page.blog?.title || 'Latest Articles'"
      :description="page.blog?.description"
      action-to="/blog"
      :action-label="t.sections.allArticles"
    />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
      <RevealOnScroll
        v-for="(post, index) in posts"
        :key="`${locale}-${getBlogSlug(post)}`"
        :delay="80 * index"
        class="h-full"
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
