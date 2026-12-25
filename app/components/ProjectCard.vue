<script setup lang="ts">
// ============================================================
// PROJECT CARD — Reusable keyboard-accessible, locale-aware project card
// Clicking the card routes internally to /projects/[slug]
// External Demo / Repo actions sit on top via relative z-10
// ============================================================

import type { Projects_enCollectionItem, Projects_idCollectionItem } from '@nuxt/content'

type ProjectItem = Projects_enCollectionItem | Projects_idCollectionItem

const props = withDefaults(defineProps<{
  project: ProjectItem
  headingTag?: 'h2' | 'h3'
  variant?: 'compact' | 'full'
}>(), {
  headingTag: 'h3',
  variant: 'compact'
})

const { t } = useLocale()

const isFull = computed(() => props.variant === 'full')
const slug = computed(() => getProjectSlug(props.project))
const detailPath = computed(() => `/projects/${slug.value}`)
const demoUrl = computed(() => getProjectDemoUrl(props.project))
const repos = computed(() => getProjectRepos(props.project))
const primaryRepo = computed(() => repos.value[0] || null)
const visibleTags = computed(() => isFull.value ? props.project.tags?.slice(0, 5) : props.project.tags?.slice(0, 3))
</script>

<template>
  <article
    class="group relative block h-full overflow-hidden rounded-xl border border-default bg-elevated/40 transition-all duration-300 hover:border-primary/30"
    :class="isFull ? 'flex flex-col hover:shadow-xl hover:shadow-primary/5' : 'hover:shadow-lg hover:shadow-primary/5'"
  >
    <!-- Image -->
    <div class="relative overflow-hidden aspect-video">
      <NuxtImg
        :src="project.image"
        :alt="project.title"
        :width="isFull ? 800 : 600"
        :height="isFull ? 450 : 338"
        :sizes="isFull ? '380px md:560px lg:600px' : '380px sm:340px lg:380px'"
        format="webp"
        :quality="75"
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
        class="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-sm px-2.5 py-1 text-xs text-white font-medium"
      >
        {{ project.date }}
      </span>
    </div>

    <!-- Content -->
    <div
      class="flex flex-col"
      :class="isFull ? 'flex-1 p-6' : 'p-4'"
    >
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
        <NuxtLink
          :to="detailPath"
          class="focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:rounded-xl after:absolute after:inset-0"
        >
          {{ project.title }}
        </NuxtLink>
      </component>

      <p
        class="text-muted"
        :class="isFull ? 'mt-2 text-sm line-clamp-3 flex-1' : 'mt-1 text-xs line-clamp-2'"
      >
        {{ project.description }}
      </p>

      <!-- Footer actions -->
      <div
        class="flex items-center justify-between gap-2"
        :class="isFull ? 'mt-5 pt-4 border-t border-default/60 text-sm' : 'mt-3 text-[11px]'"
      >
        <div class="flex items-center text-primary font-medium">
          <span>{{ isFull ? t.projects.viewDetail : t.projects.detail }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="ml-1 transition-transform group-hover:translate-x-1"
            :class="isFull ? 'size-4' : 'size-3.5'"
          />
        </div>

        <div class="relative z-10 flex items-center gap-3">
          <a
            v-if="demoUrl"
            :href="demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-1 text-muted hover:text-primary transition-colors"
            :class="isFull ? 'text-xs' : 'text-[10px]'"
          >
            <UIcon
              name="i-lucide-external-link"
              :class="isFull ? 'size-3.5' : 'size-3'"
            />
            <span>{{ t.projects.demo }}</span>
          </a>
          <span
            v-else-if="isFull"
            class="flex items-center gap-1 text-xs text-muted/60 cursor-not-allowed"
            :title="t.projects.demoUnavailable"
          >
            <UIcon
              name="i-lucide-lock"
              class="size-3"
            />
            <span>{{ t.projects.noDemo }}</span>
          </span>

          <a
            v-if="primaryRepo"
            :href="primaryRepo.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-1 text-muted hover:text-highlighted transition-colors"
            :class="isFull ? 'text-xs' : 'text-[10px]'"
          >
            <UIcon
              :name="primaryRepo.icon"
              :class="isFull ? 'size-3.5' : 'size-3'"
            />
            <span>{{ repos.length > 1 ? 'Repos' : primaryRepo.label }}</span>
          </a>
        </div>
      </div>
    </div>
  </article>
</template>
