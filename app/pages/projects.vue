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

const { data: projects } = await useAsyncData('projects', () => {
  return queryCollection('projects').order('date', 'DESC').all()
})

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
          <Motion
            v-for="(project, index) in projects"
            :key="project.id || project.title"
            :initial="{ opacity: 0, transform: 'translateY(20px)' }"
            :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
            :transition="{ delay: 0.15 * index, duration: 0.4 }"
            :in-view-options="{ once: true }"
          >
            <ProjectCard
              :project="project"
              heading-tag="h2"
              variant="full"
            />
          </Motion>
        </div>
      </UPageSection>
    </UContainer>
  </UPage>
</template>
