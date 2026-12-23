<script setup lang="ts">
// ============================================================
// LANDING PROJECTS — Grid preview (3 terbaru)
// Memakai SectionHeader + ProjectCard yang reusable
// ============================================================

import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { data: allProjects } = await useAsyncData('landing-projects', () =>
  queryCollection('projects').all()
)

const projects = computed(() => sortProjects(allProjects.value).slice(0, 3))
</script>

<template>
  <div>
    <SectionHeader
      :title="page.projects?.title || 'Featured Projects'"
      :description="page.projects?.description"
      action-to="/projects"
      action-label="View All"
    />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <RevealOnScroll
        v-for="(project, index) in projects"
        :key="project.id || project.title"
        :delay="80 * index"
      >
        <ProjectCard
          :project="project"
          heading-tag="h3"
          variant="compact"
        />
      </RevealOnScroll>
    </div>
  </div>
</template>
