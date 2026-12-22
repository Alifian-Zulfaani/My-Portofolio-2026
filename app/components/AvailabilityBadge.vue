<script setup lang="ts">
// ============================================================
// AVAILABILITY BADGE — Reusable status indicator dot + optional label
// Respects prefers-reduced-motion via motion-reduce:animate-none
// Used in: LandingHero, About page
// ============================================================

withDefaults(defineProps<{
  available: boolean
  showLabel?: boolean
  availableLabel?: string
  unavailableLabel?: string
}>(), {
  showLabel: false,
  availableLabel: 'Available for hire',
  unavailableLabel: 'Not available'
})
</script>

<template>
  <span class="inline-flex items-center gap-2">
    <span class="relative flex size-2">
      <span
        class="absolute inline-flex size-full rounded-full opacity-75"
        :class="available ? 'bg-success animate-ping motion-reduce:animate-none' : 'bg-error'"
      />
      <span
        class="relative inline-flex size-2 scale-90 rounded-full"
        :class="available ? 'bg-success' : 'bg-error'"
      />
    </span>
    <span
      v-if="showLabel"
      class="text-xs font-medium"
      :class="available ? 'text-success' : 'text-error'"
    >
      {{ available ? availableLabel : unavailableLabel }}
    </span>
  </span>
</template>
