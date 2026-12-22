<script setup lang="ts">
// ============================================================
// LANDING PROJECTS — Grid preview (3 terbaru)
// Memakai SectionHeader + ProjectCard yang reusable
// ============================================================

import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { data: projects } = await useAsyncData('landing-projects', () =>
  queryCollection('projects').order('date', 'DESC').limit(3).all()
)
</script>

<template>
  <div>
    <SectionHeader
      :title="page.projects.title"
      :description="page.projects.description"
      action-to="/projects"
      action-label="View All"
    />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <Motion
        v-for="(project, index) in projects"
        :key="project.id || project.title"
        :initial="{ opacity: 0, transform: 'translateY(20px)' }"
        :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ delay: 0.1 * index, duration: 0.4 }"
        :in-view-options="{ once: true }"
      >
        <ProjectCard
          :project="project"
          heading-tag="h3"
          variant="compact"
        />
      </Motion>
    </div>
  </div>
</template>
