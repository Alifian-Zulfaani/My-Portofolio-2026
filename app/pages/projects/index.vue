<script setup lang="ts">
// ============================================================
// PROJECTS PAGE — Grid 2-column layout
// Memakai ProjectCard + usePageSeo yang reusable
// ============================================================

const { data: page } = await useAsyncData('projects-page', () => {
  return queryCollection('pages').path('/projects').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: rawProjects } = await useAsyncData('projects', () => {
  return queryCollection('projects').all()
})

const projects = computed(() => sortProjects(rawProjects.value))

const { global } = useAppConfig()

usePageSeo(page.value)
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
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
          <RevealOnScroll
            v-for="(project, index) in projects"
            :key="project.id || project.title"
            :delay="100 * index"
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
