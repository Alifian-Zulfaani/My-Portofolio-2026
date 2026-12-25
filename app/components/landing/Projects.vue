<script setup lang="ts">
// ============================================================
// LANDING PROJECTS — Grid preview (top 3 ordered, locale-aware)
// ============================================================

import type { Index_enCollectionItem, Index_idCollectionItem } from '@nuxt/content'

defineProps<{
  page: Index_enCollectionItem | Index_idCollectionItem
}>()

const { locale, t } = useLocale()

const { data: allProjects } = await useAsyncData(
  'landing-projects',
  () => queryCollection(locale.value === 'id' ? 'projects_id' : 'projects_en').all(),
  { watch: [locale], default: () => [] }
)

const projects = computed(() => sortProjects(allProjects.value).slice(0, 3))
</script>

<template>
  <div>
    <SectionHeader
      :title="page.projects?.title || 'Featured Projects'"
      :description="page.projects?.description"
      action-to="/projects"
      :action-label="t.sections.viewAll"
    />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
      <RevealOnScroll
        v-for="(project, index) in projects"
        :key="`${locale}-${getProjectSlug(project)}`"
        :delay="80 * index"
        class="h-full"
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
