<script setup lang="ts">
// ============================================================
// BLOG DETAIL — Dynamic route /blog/[...slug] (locale-aware EN/ID)
// Keeps clean URLs /blog/<slug> across both EN & ID collections
// ============================================================

const route = useRoute()
const { locale, t, dateLocale } = useLocale()
const slug = computed(() => {
  const param = route.params.slug
  const parts = Array.isArray(param) ? param : [param]
  return parts.filter(Boolean).pop() || ''
})

const { data: allPosts } = await useAsyncData(
  `blog-detail-${slug.value}`,
  () => queryCollection(locale.value === 'id' ? 'blog_id' : 'blog_en').order('date', 'DESC').all(),
  { watch: [locale] }
)

const currentIndex = computed(() =>
  (allPosts.value || []).findIndex(item => getBlogSlug(item) === slug.value)
)
const page = computed(() =>
  currentIndex.value >= 0 ? allPosts.value![currentIndex.value] : null
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const prevPost = computed(() =>
  currentIndex.value > 0 ? allPosts.value![currentIndex.value - 1] : null
)
const nextPost = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < (allPosts.value?.length || 0) - 1
    ? allPosts.value![currentIndex.value + 1]
    : null
)

if (import.meta.server) {
  defineOgImage({
    url: page.value.image || '/about/me.webp'
  })
}

usePageSeo(page)

const requestUrl = useRequestURL()
const articleLink = computed(() => requestUrl.href)
const config = useRuntimeConfig()
const siteUrl = (config.public.siteUrl || '').replace(/\/$/, '')
const articleUrl = siteUrl ? `${siteUrl}${route.path}` : requestUrl.href
const articleImage = page.value.image
  ? (siteUrl && page.value.image.startsWith('/') ? `${siteUrl}${page.value.image}` : page.value.image)
  : undefined

useJsonLd('blog-posting', {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: page.value.title,
  description: page.value.description,
  datePublished: page.value.date ? new Date(page.value.date).toISOString() : undefined,
  url: articleUrl,
  ...(articleImage ? { image: articleImage } : {}),
  author: page.value.author?.name
    ? {
        '@type': 'Person',
        name: page.value.author.name
      }
    : undefined
})
</script>

<template>
  <div class="mt-20 px-2">
    <UContainer class="relative min-h-screen max-w-4xl">
      <UPage v-if="page">
        <!-- Back link -->
        <ULink
          to="/blog"
          class="text-sm flex items-center gap-1 text-muted hover:text-primary transition-colors"
        >
          <UIcon name="lucide:chevron-left" />
          {{ t.blog.backToBlog }}
        </ULink>

        <div class="flex flex-col gap-3 mt-8">
          <!-- Meta info -->
          <div class="flex text-xs text-muted items-center justify-center gap-2">
            <span v-if="page.date">
              {{ formatDate(page.date, dateLocale) }}
            </span>
            <span v-if="page.date && page.minRead">
              -
            </span>
            <span v-if="page.minRead">
              {{ t.blog.minReadUpper(page.minRead) }}
            </span>
          </div>

          <!-- Cover image -->
          <NuxtImg
            :src="page.image"
            :alt="page.title"
            width="1200"
            height="800"
            sizes="400px sm:640px lg:896px"
            format="webp"
            :quality="75"
            loading="eager"
            fetchpriority="high"
            decoding="sync"
            class="rounded-xl w-full aspect-video max-h-[420px] object-cover object-center shadow-lg"
          />

          <!-- Title -->
          <h1 class="text-4xl text-center font-bold max-w-3xl mx-auto mt-4 text-highlighted">
            {{ page.title }}
          </h1>

          <!-- Description -->
          <p class="text-muted text-center max-w-2xl mx-auto">
            {{ page.description }}
          </p>

          <!-- Author -->
          <div class="flex items-center justify-center gap-2 mt-2">
            <UUser
              orientation="vertical"
              color="neutral"
              variant="outline"
              class="justify-center items-center text-center"
              v-bind="page.author"
            />
          </div>
        </div>

        <!-- Article body -->
        <UPageBody class="max-w-3xl mx-auto">
          <ContentRenderer
            v-if="page.body"
            :key="`${locale}-${slug}`"
            :value="page"
          />

          <div class="flex items-center justify-end gap-2 text-sm text-muted">
            <UButton
              size="sm"
              variant="link"
              color="neutral"
              :label="t.blog.copyLink"
              @click="copyToClipboard(articleLink, t.blog.linkCopied)"
            />
          </div>

          <!-- Prev / Next Article Navigation -->
          <nav
            v-if="prevPost || nextPost"
            :aria-label="t.blog.navAria"
            class="mt-10 pt-8 border-t border-default grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <NuxtLink
              v-if="prevPost"
              :to="getBlogPath(prevPost)"
              class="group rounded-xl border border-default bg-elevated/40 p-5 transition-all hover:border-primary/30 hover:bg-elevated/70"
            >
              <p class="flex items-center gap-1 text-xs text-muted mb-1">
                <UIcon
                  name="i-lucide-arrow-left"
                  class="size-3.5 transition-transform group-hover:-translate-x-0.5"
                />
                <span>{{ prevPost.date ? formatDate(prevPost.date, dateLocale) : '' }}</span>
              </p>
              <p class="font-semibold text-highlighted group-hover:text-primary transition-colors line-clamp-2">
                {{ prevPost.title }}
              </p>
            </NuxtLink>
            <div
              v-else
              class="hidden sm:block"
            />

            <NuxtLink
              v-if="nextPost"
              :to="getBlogPath(nextPost)"
              class="group rounded-xl border border-default bg-elevated/40 p-5 text-left sm:text-right transition-all hover:border-primary/30 hover:bg-elevated/70"
            >
              <p class="flex items-center sm:justify-end gap-1 text-xs text-muted mb-1">
                <span>{{ nextPost.date ? formatDate(nextPost.date, dateLocale) : '' }}</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </p>
              <p class="font-semibold text-highlighted group-hover:text-primary transition-colors line-clamp-2">
                {{ nextPost.title }}
              </p>
            </NuxtLink>
          </nav>
        </UPageBody>
      </UPage>
    </UContainer>
  </div>
</template>
