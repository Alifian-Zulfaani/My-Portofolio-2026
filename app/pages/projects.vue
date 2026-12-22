<script setup lang="ts">
// ============================================================
// PROJECTS PAGE — Grid 2-column layout
// PERBEDAAN dari source: Grid cards (bukan horizontal alternating)
// Hover: scale + overlay + border glow
// Pattern tetap: useAsyncData + queryCollection
// ============================================================

const { data: page } = await useAsyncData("projects-page", () => {
  return queryCollection("pages").path("/projects").first();
});
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Page not found",
    fatal: true,
  });
}

const { data: projects } = await useAsyncData("projects", () => {
  return queryCollection("projects").order("date", "DESC").all();
});

const { global } = useAppConfig();

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description,
});
</script>

<template>
  <UPage v-if="page">
    <UContainer>
      <!-- Page Header -->
      <UPageHero
        :title="page.title"
        :description="page.description"
        :ui="{
          title: 'mx-0! text-left',
          description: 'mx-0! text-left',
          links: 'justify-start',
        }"
      >
        <template #links>
          <div v-if="page.links" class="flex items-center gap-2">
            <UButton
              v-if="page.links[0]"
              v-bind="page.links[0]"
              :to="global.meetingLink"
            />
            <UButton
              v-if="page.links[1]"
              v-bind="page.links[1]"
              :to="`mailto:${global.email}`"
            />
          </div>
        </template>
      </UPageHero>

      <!-- Projects Grid -->
      <UPageSection
        :ui="{
          container: 'pt-0!',
        }"
      >
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Motion
            v-for="(project, index) in projects"
            :key="`${project.title}-${$route.path}`"
            :initial="{ opacity: 0, transform: 'translateY(20px)' }"
            :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
            :transition="{ delay: 0.15 * index, duration: 0.4 }"
            :in-view-options="{ once: true }"
          >
            <article
              class="group relative block overflow-hidden rounded-xl border border-default bg-elevated/40 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              <!-- Image -->
              <div class="relative overflow-hidden aspect-video">
                <NuxtImg
                  :src="project.image"
                  :alt="project.title"
                  width="800"
                  height="450"
                  sizes="(max-width: 767px) 100vw, 600px"
                  format="webp"
                  loading="lazy"
                  decoding="async"
                  class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <!-- Year badge -->
                <span
                  class="absolute top-3 right-3 rounded-full bg-black/50 backdrop-blur-sm px-2.5 py-1 text-xs text-white font-medium"
                >
                  {{ project.date }}
                </span>
              </div>

              <!-- Content -->
              <div class="p-6">
                <!-- Tags -->
                <div class="flex flex-wrap gap-1.5 mb-3">
                  <span
                    v-for="tag in project.tags"
                    :key="tag"
                    class="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary"
                  >
                    {{ tag }}
                  </span>
                </div>

                <h2
                  class="text-lg font-semibold text-highlighted group-hover:text-primary transition-colors"
                >
                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:rounded-xl after:absolute after:inset-0"
                  >
                    {{ project.title }}
                  </a>
                </h2>
                <p class="mt-2 text-sm text-muted line-clamp-3">
                  {{ project.description }}
                </p>

                <!-- View link -->
                <div class="mt-4 flex items-center justify-between text-sm">
                  <div class="flex items-center text-primary">
                    <span>View Project</span>
                    <UIcon
                      name="i-lucide-arrow-right"
                      class="size-4 ml-1 transition-transform group-hover:translate-x-1"
                    />
                  </div>
                  <a
                    v-if="project.github"
                    :href="project.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="relative z-10 flex items-center gap-1.5 text-xs text-muted hover:text-highlighted transition-colors"
                  >
                    <UIcon name="i-simple-icons-github" class="size-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </article>
          </Motion>
        </div>
      </UPageSection>
    </UContainer>
  </UPage>
</template>
