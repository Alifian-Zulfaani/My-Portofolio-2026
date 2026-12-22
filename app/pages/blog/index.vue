<script setup lang="ts">
// ============================================================
// BLOG INDEX — 3-column card grid
// Memakai BlogCard + usePageSeo yang reusable
// ============================================================

const { data: page } = await useAsyncData('blog-page', () => {
  return queryCollection('pages').path('/blog').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: posts } = await useAsyncData('blogs', () =>
  queryCollection('blog').order('date', 'DESC').all()
)
if (!posts.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog posts not found',
    fatal: true
  })
}

usePageSeo(page.value)
</script>

<template>
  <UPage v-if="page">
    <UContainer>
      <UPageHero
        :title="page.title"
        :description="page.description"
        :ui="{
          title: 'mx-0! text-left',
          description: 'mx-0! text-left',
          links: 'justify-start'
        }"
      />

      <UPageSection
        :ui="{
          container: 'pt-0!'
        }"
      >
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <RevealOnScroll
            v-for="(post, index) in posts"
            :key="post.path"
            :delay="80 * index"
          >
            <BlogCard
              :post="post"
              heading-tag="h2"
              variant="full"
            />
          </RevealOnScroll>
        </div>
      </UPageSection>
    </UContainer>
  </UPage>
</template>
