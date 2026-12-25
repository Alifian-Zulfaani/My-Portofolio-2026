<script setup lang="ts">
// ============================================================
// PROJECTS PAGE — Grid 2-column layout (locale-aware EN/ID)
// ============================================================

const { locale } = useLocale()

const { data: page } = await useAsyncData(
  'projects-page',
  async () => {
    const all = await queryCollection(locale.value === 'id' ? 'pages_id' : 'pages_en').all()
    return all.find(item => item.path?.endsWith('/projects')) || all[0] || null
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

const { data: rawProjects } = await useAsyncData(
  'projects',
  () => queryCollection(locale.value === 'id' ? 'projects_id' : 'projects_en').all(),
  { watch: [locale] }
)

const projects = computed(() => sortProjects(rawProjects.value))
const { global } = useAppConfig()

usePageSeo(page)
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
          links: 'justify-start'
        }"
      >
        <template #links>
          <div
            v-if="page.links"
            class="flex items-center gap-2"
          >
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
          container: 'pt-0!'
        }"
      >
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 items-stretch">
          <RevealOnScroll
            v-for="(project, index) in projects"
            :key="`${locale}-${getProjectSlug(project)}`"
            :delay="100 * index"
            class="h-full"
          >
            <ProjectCard
              :project="project"
              heading-tag="h2"
              variant="full"
            />
          </RevealOnScroll>
        </div>
      </UPageSection>
    </UContainer>
  </UPage>
</template>
