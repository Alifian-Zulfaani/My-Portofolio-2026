<script setup lang="ts">
// ============================================================
// BLOG INDEX — 3-column card grid (locale-aware EN/ID)
// ============================================================

const { locale } = useLocale()

const { data: page } = await useAsyncData(
  'blog-page',
  async () => {
    const all = await queryCollection(locale.value === 'id' ? 'pages_id' : 'pages_en').all()
    return all.find(item => item.path?.endsWith('/blog')) || all[0] || null
  },
  { watch: [locale] }
)
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: posts } = await useAsyncData(
  'blogs',
  () => queryCollection(locale.value === 'id' ? 'blog_id' : 'blog_en').order('date', 'DESC').all(),
  { watch: [locale] }
)
if (!posts.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog posts not found',
    fatal: true
  })
}

usePageSeo(page)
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
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          <RevealOnScroll
            v-for="(post, index) in posts"
            :key="`${locale}-${getBlogSlug(post)}`"
            :delay="80 * index"
            class="h-full"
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
