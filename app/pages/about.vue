<script setup lang="ts">
// ============================================================
// ABOUT PAGE — Bio + skills grid + image gallery (locale-aware EN/ID)
// ============================================================

const { locale, t } = useLocale()

const { data: page } = await useAsyncData(
  'about',
  () => queryCollection(locale.value === 'id' ? 'about_id' : 'about_en').first(),
  { watch: [locale] }
)
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { global } = useAppConfig()

usePageSeo(page)
</script>

<template>
  <UPage v-if="page">
    <UContainer>
      <!-- Hero section with profile -->
      <UPageSection
        :ui="{
          container: 'py-16 sm:py-24'
        }"
      >
        <div class="grid grid-cols-1 gap-12 lg:grid-cols-3 items-start">
          <!-- Left: Profile card (above fold — visible immediately on SSR) -->
          <div class="lg:sticky lg:top-24">
            <div class="rounded-2xl border border-default bg-elevated/40 p-6 text-center">
              <NuxtImg
                class="mx-auto size-28 rounded-2xl object-cover ring-2 ring-default ring-offset-4 ring-offset-bg"
                :src="global.picture?.light!"
                :alt="global.picture?.alt!"
                width="112"
                height="112"
                sizes="112px"
                format="webp"
                loading="eager"
                decoding="async"
              />
              <p class="mt-4 text-xl font-bold text-highlighted">
                {{ global.name }}
              </p>
              <p class="text-sm text-muted mt-1">
                {{ global.role }}
              </p>

              <!-- Availability badge -->
              <div class="mt-4 flex items-center justify-center">
                <AvailabilityBadge
                  :available="global.available"
                  show-label
                />
              </div>

              <!-- Contact buttons -->
              <div class="mt-6 flex flex-col gap-2">
                <UButton
                  :to="`mailto:${global.email}`"
                  :label="t.about.getInTouch"
                  icon="i-lucide-mail"
                  block
                />
                <UButton
                  :to="global.meetingLink"
                  :label="t.about.whatsapp"
                  icon="i-simple-icons-whatsapp"
                  variant="outline"
                  color="neutral"
                  target="_blank"
                  block
                />
              </div>

              <!-- Skills -->
              <div
                v-if="page.skills?.length"
                class="mt-6 pt-6 border-t border-default"
              >
                <p class="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                  {{ t.about.skills }}
                </p>
                <div class="flex flex-wrap justify-center gap-1.5">
                  <SkillBadge
                    v-for="skill in page.skills"
                    :key="skill"
                    :label="skill"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Bio content -->
          <div class="lg:col-span-2">
            <div>
              <h1 class="text-3xl font-bold text-highlighted mb-2">
                {{ page.title }}
              </h1>
              <p class="text-muted mb-8">
                {{ page.description }}
              </p>
            </div>

            <div class="prose prose-slate dark:prose-invert max-w-none">
              <MDC
                :key="locale"
                :value="page.content"
                unwrap="p"
              />
            </div>

            <!-- Image Gallery -->
            <RevealOnScroll
              v-if="page.images?.length"
              class="mt-12"
            >
              <h2 class="text-lg font-semibold text-highlighted mb-4">
                {{ t.about.gallery }}
              </h2>
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  v-for="(image, index) in page.images"
                  :key="index"
                  class="group overflow-hidden rounded-xl border border-default"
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
                  <p class="px-3 py-2 text-xs text-muted text-center">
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
