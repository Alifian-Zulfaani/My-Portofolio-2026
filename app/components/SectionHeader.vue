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
    <RevealOnScroll>
      <h2 class="text-xl font-bold tracking-tight text-highlighted sm:text-2xl">
        {{ title }}
      </h2>
      <p
        v-if="description"
        class="mt-1 text-sm text-muted"
      >
        {{ description }}
      </p>
    </RevealOnScroll>

    <RevealOnScroll
      v-if="actionTo && actionLabel"
      :delay="150"
      direction="none"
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
    </RevealOnScroll>
  </div>
</template>
