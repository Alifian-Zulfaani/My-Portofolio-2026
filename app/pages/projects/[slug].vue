<script setup lang="ts">
// ============================================================
// PROJECT DETAIL PAGE — Dynamic case study route /projects/[slug]
// Locale-aware EN/ID (default EN)
// ============================================================

const route = useRoute()
const { locale, t } = useLocale()
const slug = computed(() => String(route.params.slug || ''))

const { data: allProjects } = await useAsyncData(
  'projects-all-ordered',
  () => queryCollection(locale.value === 'id' ? 'projects_id' : 'projects_en').all(),
  { watch: [locale] }
)

const orderedProjects = computed(() => sortProjects(allProjects.value))
const currentIndex = computed(() =>
  orderedProjects.value.findIndex(item => getProjectSlug(item) === slug.value)
)
const project = computed(() =>
  currentIndex.value >= 0 ? orderedProjects.value[currentIndex.value] : null
)

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found',
    fatal: true
  })
}

const prevProject = computed(() =>
  currentIndex.value > 0 ? orderedProjects.value[currentIndex.value - 1] : null
)
const nextProject = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < orderedProjects.value.length - 1
    ? orderedProjects.value[currentIndex.value + 1]
    : null
)

const demoUrl = computed(() => project.value ? getProjectDemoUrl(project.value) : undefined)
const repos = computed(() => project.value ? getProjectRepos(project.value) : [])

const statusLabel = computed(() => {
  const s = (project.value?.status || '').toLowerCase()
  if (s === 'live') return t.value.projects.statuses.live
  if (s === 'production') return t.value.projects.statuses.production
  if (s === 'completed') return t.value.projects.statuses.completed
  if (s === 'development') return t.value.projects.statuses.development
  return project.value?.status || ''
})

const statusColor = computed(() => {
  const s = (project.value?.status || '').toLowerCase()
  if (s === 'live' || s === 'production') return 'success'
  if (s === 'completed') return 'primary'
  if (s === 'development') return 'warning'
  return 'neutral'
})

usePageSeo(project)

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteUrl = (config.public.siteUrl || '').replace(/\/$/, '')
const projectUrl = siteUrl ? `${siteUrl}${route.path}` : requestUrl.href
const projectImage = computed(() => {
  const img = project.value?.image
  if (!img) return undefined
  return siteUrl && img.startsWith('/') ? `${siteUrl}${img}` : img
})

const { global } = useAppConfig()

useJsonLd('project-detail', {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: project.value.title,
  description: project.value.description,
  applicationCategory: project.value.category || 'WebApplication',
  operatingSystem: 'Web',
  url: projectUrl,
  ...(projectImage.value ? { image: projectImage.value } : {}),
  dateCreated: project.value.date,
  author: {
    '@type': 'Person',
    name: global.name
  },
  ...(demoUrl.value ? { installUrl: demoUrl.value } : {})
})
</script>

<template>
  <div v-if="project">
    <UContainer class="py-12 sm:py-16 lg:py-20">
      <!-- Back Link -->
      <ULink
        to="/projects"
        class="inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary transition-colors mb-8"
      >
        <UIcon
          name="i-lucide-chevron-left"
          class="size-4"
        />
        <span>{{ t.projects.backToProjects }}</span>
      </ULink>

      <!-- Header -->
      <header class="max-w-4xl mb-8">
        <div class="flex flex-wrap items-center gap-2 mb-4">
          <span class="rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted ring-1 ring-default">
            {{ project.date }}
          </span>
          <span
            v-if="project.category"
            class="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/20"
          >
            {{ project.category }}
          </span>
          <UBadge
            v-if="project.status"
            :label="statusLabel"
            :color="statusColor"
            variant="subtle"
            size="sm"
          />
        </div>

        <h1 class="text-3xl font-bold tracking-tight text-highlighted sm:text-4xl lg:text-5xl">
          {{ project.title }}
        </h1>

        <p class="mt-4 text-base text-muted leading-relaxed sm:text-lg">
          {{ project.description }}
        </p>

        <!-- Primary Action Buttons -->
        <div class="mt-6 flex flex-wrap items-center gap-3">
          <UButton
            v-if="demoUrl"
            :to="demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            :label="t.projects.liveDemo"
            icon="i-lucide-external-link"
            size="lg"
          />
          <UButton
            v-else
            :label="t.projects.demoUnavailable"
            icon="i-lucide-lock"
            color="neutral"
            variant="soft"
            size="lg"
            disabled
          />

          <UButton
            v-for="repo in repos"
            :key="repo.url"
            :to="repo.url"
            target="_blank"
            rel="noopener noreferrer"
            :label="repo.label"
            :icon="repo.icon"
            color="neutral"
            variant="outline"
            size="lg"
          />
        </div>
      </header>

      <!-- Showcase Banner (LCP element) -->
      <div class="mb-12 overflow-hidden rounded-2xl border border-default bg-elevated/40 shadow-xl">
        <NuxtImg
          :src="project.image"
          :alt="`${project.title} showcase banner`"
          width="800"
          height="450"
          sizes="400px sm:640px lg:1200px"
          format="webp"
          :quality="82"
          loading="eager"
          fetchpriority="high"
          decoding="sync"
          class="w-full aspect-video object-cover"
        />
      </div>

      <!-- Main 2-Column Content -->
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12 items-start">
        <!-- Left: Case Study Details -->
        <div class="lg:col-span-2 space-y-12">
          <!-- Overview -->
          <section v-if="project.overview?.length">
            <h2 class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl mb-4">
              {{ t.projects.overview }}
            </h2>
            <div class="space-y-4 text-sm sm:text-base leading-relaxed text-muted">
              <p
                v-for="(paragraph, idx) in project.overview"
                :key="idx"
              >
                {{ paragraph }}
              </p>
            </div>
          </section>

          <!-- Key Features -->
          <section v-if="project.features?.length">
            <h2 class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl mb-5">
              {{ t.projects.features }}
            </h2>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <RevealOnScroll
                v-for="(feature, idx) in project.features"
                :key="`${locale}-${feature.title}`"
                :delay="60 * idx"
              >
                <div class="h-full rounded-xl border border-default bg-elevated/40 p-5 transition-colors hover:border-primary/30 hover:bg-elevated/70">
                  <div class="mb-3 inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UIcon
                      :name="feature.icon || 'i-lucide-check-circle'"
                      class="size-4.5"
                    />
                  </div>
                  <h3 class="text-sm font-semibold text-highlighted mb-1.5">
                    {{ feature.title }}
                  </h3>
                  <p class="text-xs sm:text-sm text-muted leading-relaxed">
                    {{ feature.description }}
                  </p>
                </div>
              </RevealOnScroll>
            </div>
          </section>

          <!-- Architecture / Technical Highlights -->
          <section v-if="project.architecture?.length">
            <h2 class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl mb-4">
              {{ t.projects.architecture }}
            </h2>
            <ul class="space-y-3 rounded-xl border border-default bg-elevated/40 p-5 sm:p-6">
              <li
                v-for="(point, idx) in project.architecture"
                :key="idx"
                class="flex items-start gap-3 text-sm text-muted leading-relaxed"
              >
                <UIcon
                  name="i-lucide-check"
                  class="size-4 text-primary shrink-0 mt-0.5"
                />
                <span>{{ point }}</span>
              </li>
            </ul>
          </section>
        </div>

        <!-- Right: Sticky Project Info Card -->
        <aside class="lg:sticky lg:top-24">
          <div class="rounded-2xl border border-default bg-elevated/40 p-6 space-y-6">
            <div>
              <h2 class="text-xs font-semibold text-muted uppercase tracking-wider mb-4">
                {{ t.projects.info }}
              </h2>
              <dl class="space-y-3 text-sm">
                <div class="flex items-center justify-between gap-4">
                  <dt class="text-muted">
                    {{ t.projects.year }}
                  </dt>
                  <dd class="font-medium text-highlighted">
                    {{ project.date }}
                  </dd>
                </div>
                <div
                  v-if="project.role"
                  class="flex items-center justify-between gap-4"
                >
                  <dt class="text-muted">
                    {{ t.projects.role }}
                  </dt>
                  <dd class="font-medium text-highlighted text-right">
                    {{ project.role }}
                  </dd>
                </div>
                <div
                  v-if="project.status"
                  class="flex items-center justify-between gap-4"
                >
                  <dt class="text-muted">
                    {{ t.projects.status }}
                  </dt>
                  <dd>
                    <UBadge
                      :label="statusLabel"
                      :color="statusColor"
                      variant="subtle"
                      size="xs"
                    />
                  </dd>
                </div>
                <div
                  v-if="project.category"
                  class="flex items-center justify-between gap-4"
                >
                  <dt class="text-muted">
                    {{ t.projects.category }}
                  </dt>
                  <dd class="font-medium text-highlighted text-right">
                    {{ project.category }}
                  </dd>
                </div>
              </dl>
            </div>

            <!-- Tech Stack -->
            <div
              v-if="project.tags?.length"
              class="pt-6 border-t border-default"
            >
              <h2 class="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                {{ t.projects.techStack }}
              </h2>
              <div class="flex flex-wrap gap-1.5">
                <SkillBadge
                  v-for="tag in project.tags"
                  :key="tag"
                  :label="tag"
                />
              </div>
            </div>

            <!-- Links -->
            <div class="pt-6 border-t border-default flex flex-col gap-2">
              <UButton
                v-if="demoUrl"
                :to="demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                :label="t.projects.accessLiveDemo"
                icon="i-lucide-external-link"
                block
              />
              <UButton
                v-else
                :label="t.projects.demoUnavailable"
                icon="i-lucide-lock"
                color="neutral"
                variant="soft"
                block
                disabled
              />

              <UButton
                v-for="repo in repos"
                :key="repo.url"
                :to="repo.url"
                target="_blank"
                rel="noopener noreferrer"
                :label="repo.label"
                :icon="repo.icon"
                color="neutral"
                variant="outline"
                block
              />
            </div>
          </div>
        </aside>
      </div>

      <!-- Prev / Next Project Navigation -->
      <nav
        v-if="prevProject || nextProject"
        :aria-label="t.projects.navAria"
        class="mt-16 pt-8 border-t border-default grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <NuxtLink
          v-if="prevProject"
          :to="`/projects/${getProjectSlug(prevProject)}`"
          class="group rounded-xl border border-default bg-elevated/40 p-5 transition-all hover:border-primary/30 hover:bg-elevated/70"
        >
          <p class="flex items-center gap-1 text-xs text-muted mb-1">
            <UIcon
              name="i-lucide-arrow-left"
              class="size-3.5 transition-transform group-hover:-translate-x-0.5"
            />
            <span>{{ t.projects.prevProject }}</span>
          </p>
          <p class="font-semibold text-highlighted group-hover:text-primary transition-colors">
            {{ prevProject.title }}
          </p>
        </NuxtLink>
        <div
          v-else
          class="hidden sm:block"
        />

        <NuxtLink
          v-if="nextProject"
          :to="`/projects/${getProjectSlug(nextProject)}`"
          class="group rounded-xl border border-default bg-elevated/40 p-5 text-left sm:text-right transition-all hover:border-primary/30 hover:bg-elevated/70"
        >
          <p class="flex items-center sm:justify-end gap-1 text-xs text-muted mb-1">
            <span>{{ t.projects.nextProject }}</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </p>
          <p class="font-semibold text-highlighted group-hover:text-primary transition-colors">
            {{ nextProject.title }}
          </p>
        </NuxtLink>
      </nav>
    </UContainer>
  </div>
</template>
