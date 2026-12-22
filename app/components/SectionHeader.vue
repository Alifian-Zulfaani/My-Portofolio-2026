<script setup lang="ts">
// ============================================================
// SECTION HEADER — Reusable heading + description + optional action CTA
// Used in: LandingProjects, LandingBlog
// ============================================================

defineProps<{
  title: string
  description?: string
  actionTo?: string
  actionLabel?: string
}>()
</script>

<template>
  <div class="flex items-end justify-between mb-6 gap-4">
    <Motion
      :initial="{ opacity: 0, transform: 'translateY(20px)' }"
      :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.5 }"
      :in-view-options="{ once: true }"
    >
      <h2 class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl">
        {{ title }}
      </h2>
      <p
        v-if="description"
        class="mt-1 text-sm text-muted"
      >
        {{ description }}
      </p>
    </Motion>

    <Motion
      v-if="actionTo && actionLabel"
      :initial="{ opacity: 0 }"
      :while-in-view="{ opacity: 1 }"
      :transition="{ delay: 0.3 }"
      :in-view-options="{ once: true }"
      class="shrink-0"
    >
      <UButton
        :to="actionTo"
        :label="actionLabel"
        variant="ghost"
        color="primary"
        size="sm"
        trailing-icon="i-lucide-arrow-right"
      />
    </Motion>
  </div>
</template>
