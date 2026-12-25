<script setup lang="ts">
// ============================================================
// ABOUT PAGE — Balanced sticky profile card + bio, skills & gallery
// Sidebar includes live portfolio stats so it feels proportional
// while still fitting cleanly inside standard laptop viewports
// ============================================================

const { locale, t } = useLocale()

const [{ data: page }, { data: projectCount }, { data: blogCount }] = await Promise.all([
  useAsyncData(
    'about',
    () => queryCollection(locale.value === 'id' ? 'about_id' : 'about_en').first(),
    { watch: [locale] }
  ),
  useAsyncData(
    'about-project-count',
    () => queryCollection(locale.value === 'id' ? 'projects_id' : 'projects_en').count(),
    { watch: [locale], default: () => 0 }
  ),
  useAsyncData(
    'about-blog-count',
    () => queryCollection(locale.value === 'id' ? 'blog_id' : 'blog_en').count(),
    { watch: [locale], default: () => 0 }
  )
])

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { global } = useAppConfig()

const NuxtLink = resolveComponent('NuxtLink')

const stats = computed(() => [
  { label: t.value.about.stats.projects, value: projectCount.value, to: '/projects' },
  { label: t.value.about.stats.articles, value: blogCount.value, to: '/blog' },
  { label: t.value.about.stats.skills, value: page.value?.skills?.length || 0 }
])

usePageSeo(page)
</script>

<template>
  <UPage v-if="page">
    <UContainer>
      <UPageSection
        :ui="{
          container: 'py-14 sm:py-20'
        }"
      >
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12 items-start">
          <!-- Left: Balanced Sticky Profile Card (fits cleanly even on 600px laptop viewports) -->
          <aside class="lg:sticky lg:top-20">
            <div class="rounded-2xl border border-default bg-elevated/40 p-6 text-center shadow-sm">
              <div class="relative mx-auto w-fit">
                <div class="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-primary/25 via-primary/5 to-transparent blur-md" />
                <NuxtImg
                  class="relative size-24 sm:size-28 rounded-2xl object-cover ring-2 ring-default/80 ring-offset-4 ring-offset-bg shadow-lg"
                  :src="global.picture?.light!"
                  :alt="global.picture?.alt!"
                  width="112"
                  height="112"
                  sizes="112px"
                  format="webp"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <p class="mt-4 text-xl font-bold text-highlighted">
                {{ global.name }}
              </p>
              <p class="text-sm text-muted mt-0.5">
                {{ global.role }}
              </p>

              <!-- Availability badge -->
              <div class="mt-3 flex items-center justify-center">
                <AvailabilityBadge
                  :available="global.available"
                  show-label
                />
              </div>

              <!-- Live Portfolio Stats -->
              <div class="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-default/60 bg-default/40 p-2.5">
                <component
                  :is="stat.to ? NuxtLink : 'div'"
                  v-for="stat in stats"
                  :key="stat.label"
                  :to="stat.to"
                  class="rounded-lg py-1 transition-colors"
                  :class="stat.to ? 'hover:bg-elevated/80' : ''"
                >
                  <p class="text-base font-bold text-highlighted leading-tight">
                    {{ stat.value }}
                  </p>
                  <p class="text-[11px] text-muted mt-0.5">
                    {{ stat.label }}
                  </p>
                </component>
              </div>

              <!-- Compact 2-column contact buttons -->
              <div class="mt-4 grid grid-cols-2 gap-2">
                <UButton
                  :to="`mailto:${global.email}`"
                  :label="t.about.getInTouch"
                  icon="i-lucide-mail"
                  size="sm"
                  class="justify-center"
                />
                <UButton
                  :to="global.meetingLink"
                  :label="t.about.whatsapp"
                  icon="i-simple-icons-whatsapp"
                  variant="outline"
                  color="neutral"
                  size="sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="justify-center"
                />
              </div>

              <!-- Email & Social Links -->
              <div class="mt-4 pt-4 border-t border-default/60 flex flex-col items-center gap-2.5">
                <a
                  :href="`mailto:${global.email}`"
                  class="text-xs text-muted hover:text-primary transition-colors truncate max-w-full"
                >
                  {{ global.email }}
                </a>
                <SocialLinks size="sm" />
              </div>
            </div>
          </aside>

          <!-- Right: Bio, Skills & Gallery -->
          <div class="lg:col-span-2 space-y-12">
            <div>
              <h1 class="text-3xl font-bold text-highlighted mb-2">
                {{ page.title }}
              </h1>
              <p class="text-muted mb-8">
                {{ page.description }}
              </p>

              <div class="prose prose-slate dark:prose-invert max-w-none">
                <MDC
                  :key="locale"
                  :value="page.content"
                />
              </div>
            </div>

            <!-- Skills -->
            <RevealOnScroll v-if="page.skills?.length">
              <h2 class="text-lg font-semibold text-highlighted mb-4">
                {{ t.about.skills }}
              </h2>
              <div class="rounded-xl border border-default bg-elevated/40 p-5 flex flex-wrap gap-2">
                <SkillBadge
                  v-for="skill in page.skills"
                  :key="skill"
                  :label="skill"
                />
              </div>
            </RevealOnScroll>

            <!-- Image Gallery -->
            <RevealOnScroll v-if="page.images?.length">
              <h2 class="text-lg font-semibold text-highlighted mb-4">
                {{ t.about.gallery }}
              </h2>
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  v-for="(image, index) in page.images"
                  :key="index"
                  class="group overflow-hidden rounded-xl border border-default bg-elevated/40"
                >
                  <NuxtImg
                    :src="image.src"
                    :alt="image.alt"
                    width="600"
                    height="450"
                    sizes="380px sm:360px lg:420px"
                    format="webp"
                    loading="lazy"
                    decoding="async"
                    class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <p class="px-3 py-2.5 text-xs font-medium text-muted text-center">
                    {{ image.alt }}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </UPageSection>
    </UContainer>
  </UPage>
</template>
