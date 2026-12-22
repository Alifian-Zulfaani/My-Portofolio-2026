<script setup lang="ts">
// ============================================================
// SOCIAL LINKS — Reusable social icon buttons from app.config.ts
// Used in: LandingHero, AppFooter
// ============================================================

withDefaults(defineProps<{
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
}>(), {
  size: 'sm'
})

const { footer } = useAppConfig()
</script>

<template>
  <div class="flex items-center gap-1">
    <UButton
      v-for="(link, index) of footer?.links"
      :key="index"
      v-bind="{ size, color: 'neutral', variant: 'ghost', ...link }"
    />
  </div>
</template>
