<script setup lang="ts">
// ============================================================
// BLOG DETAIL — Dynamic route [...slug]
// Pattern sama: queryCollection by path, surround nav, breadcrumb
// Styling disesuaikan dengan theme baru
// ============================================================

import type { ContentNavigationItem } from '@nuxt/content'
import { mapContentNavigation } from '@nuxt/ui/utils/content'
import { findPageBreadcrumb } from '@nuxt/content/utils'

const route = useRoute()

const { data: page } = await useAsyncData(route.path, () =>
  queryCollection('blog').path(route.path).first()
)
if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const { data: surround } = await useAsyncData(`${route.path}-surround`, () =>
  queryCollectionItemSurroundings('blog', route.path, {
    fields: ['description']
  })
)

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation', ref([]))
const blogNavigation = computed(() => navigation.value.find(item => item.path === '/blog')?.children || [])

const breadcrumb = computed(() => mapContentNavigation(findPageBreadcrumb(blogNavigation?.value, page.value?.path)).map(({ icon, ...link }) => link))

defineOgImage({
  url: page.value.image || '/about/me.webp'
})

usePageSeo(page.value)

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
          Back to Blog
        </ULink>

        <div class="flex flex-col gap-3 mt-8">
          <!-- Meta info -->
          <div class="flex text-xs text-muted items-center justify-center gap-2">
            <span v-if="page.date">
              {{ formatDate(page.date) }}
            </span>
            <span v-if="page.date && page.minRead">
              -
            </span>
            <span v-if="page.minRead">
              {{ page.minRead }} MIN READ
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
            :value="page"
          />

          <div class="flex items-center justify-end gap-2 text-sm text-muted">
            <UButton
              size="sm"
              variant="link"
              color="neutral"
              label="Copy link"
              @click="copyToClipboard(articleLink, 'Article link copied to clipboard')"
            />
          </div>

          <UContentSurround :surround />
        </UPageBody>
      </UPage>
    </UContainer>
  </div>
</template>
