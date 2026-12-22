<script setup lang="ts">
// ============================================================
// PROJECT CARD — Reusable keyboard-accessible project showcase card
// Uses stretched-link pattern on title + separate repo link (GitHub/GitLab)
// Used in: LandingProjects (compact), /projects page (full)
// ============================================================

import type { ProjectsCollectionItem } from '@nuxt/content'

const props = withDefaults(defineProps<{
  project: ProjectsCollectionItem
  headingTag?: 'h2' | 'h3'
  variant?: 'compact' | 'full'
}>(), {
  headingTag: 'h3',
  variant: 'compact'
})

const isFull = computed(() => props.variant === 'full')
const visibleTags = computed(() => isFull.value ? props.project.tags : props.project.tags?.slice(0, 3))
const repoMeta = computed(() => props.project.github ? getRepoMeta(props.project.github) : null)
</script>

<template>
  <article
    class="group relative block overflow-hidden rounded-xl border border-default bg-elevated/40 transition-all duration-300 hover:border-primary/30"
    :class="isFull ? 'hover:shadow-xl hover:shadow-primary/5' : 'hover:shadow-lg hover:shadow-primary/5'"
  >
    <!-- Image -->
    <div class="relative overflow-hidden aspect-video">
      <NuxtImg
        :src="project.image"
        :alt="project.title"
        :width="isFull ? 800 : 600"
        :height="isFull ? 450 : 338"
        :sizes="isFull ? '(max-width: 767px) 100vw, 600px' : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px'"
        format="webp"
        loading="lazy"
        decoding="async"
        class="size-full object-cover transition-transform duration-500"
        :class="isFull ? 'group-hover:scale-105' : 'group-hover:scale-110'"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        :class="isFull ? 'from-black/50' : 'from-black/60'"
      />

      <!-- Year badge -->
      <span
        v-if="isFull"
        class="absolute top-3 right-3 rounded-full bg-black/50 backdrop-blur-sm px-2.5 py-1 text-xs text-white font-medium"
      >
        {{ project.date }}
      </span>
    </div>

    <!-- Content -->
    <div :class="isFull ? 'p-6' : 'p-4'">
      <!-- Tags -->
      <div
        class="flex flex-wrap"
        :class="isFull ? 'gap-1.5 mb-3' : 'gap-1 mb-2'"
      >
        <span
          v-for="tag in visibleTags"
          :key="tag"
          class="rounded-full bg-primary/10 font-medium text-primary"
          :class="isFull ? 'px-2.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-[10px]'"
        >
          {{ tag }}
        </span>
      </div>

      <component
        :is="headingTag"
        class="font-semibold text-highlighted group-hover:text-primary transition-colors"
        :class="isFull ? 'text-lg' : 'text-sm'"
      >
        <a
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:rounded-xl after:absolute after:inset-0"
        >
          {{ project.title }}
        </a>
      </component>

      <p
        class="text-muted"
        :class="isFull ? 'mt-2 text-sm line-clamp-3' : 'mt-1 text-xs line-clamp-2'"
      >
        {{ project.description }}
      </p>

      <!-- Footer actions -->
      <div
        v-if="isFull || (project.github && repoMeta)"
        class="flex items-center"
        :class="isFull ? 'mt-4 justify-between text-sm' : 'mt-3 justify-end'"
      >
        <div
          v-if="isFull"
          class="flex items-center text-primary"
        >
          <span>View Project</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 ml-1 transition-transform group-hover:translate-x-1"
          />
        </div>
        <a
          v-if="project.github && repoMeta"
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          class="relative z-10 flex items-center gap-1.5 text-muted hover:text-highlighted transition-colors"
          :class="isFull ? 'text-xs' : 'text-[10px]'"
        >
          <UIcon
            :name="repoMeta.icon"
            :class="isFull ? 'size-4' : 'size-3.5'"
          />
          <span>{{ repoMeta.label }}</span>
        </a>
      </div>
    </div>
  </article>
</template>
