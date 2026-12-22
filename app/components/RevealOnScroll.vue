<script setup lang="ts">
// ============================================================
// REVEAL ON SCROLL — Lightweight CSS + IntersectionObserver reveal
// Replaces motion-v (~120 KB JS + heavy bootup/layout thrashing)
// Respects prefers-reduced-motion automatically
// ============================================================

const props = withDefaults(defineProps<{
  delay?: number
  direction?: 'up' | 'left' | 'none'
}>(), {
  delay: 0,
  direction: 'up'
})

const el = ref<HTMLElement | null>(null)
const isVisible = ref(false)
const isReady = ref(false)

onMounted(() => {
  if (!el.value) return

  // Immediately visible if reduced motion is preferred
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isVisible.value = true
    return
  }

  // Use IntersectionObserver without getBoundingClientRect() to avoid forced reflow
  const { stop } = useIntersectionObserver(
    el,
    ([entry]) => {
      if (!entry) return
      if (entry.isIntersecting) {
        isVisible.value = true
        stop()
      } else {
        isReady.value = true
      }
    },
    { threshold: 0.05 }
  )
})

const transformClass = computed(() => {
  if (!isReady.value || isVisible.value) return 'opacity-100 translate-y-0 translate-x-0'
  if (props.direction === 'left') return 'opacity-0 -translate-x-5'
  if (props.direction === 'none') return 'opacity-0'
  return 'opacity-0 translate-y-5'
})
</script>

<template>
  <div
    ref="el"
    class="transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0"
    :class="transformClass"
    :style="isReady && delay ? { transitionDelay: `${delay}ms` } : undefined"
  >
    <slot />
  </div>
</template>
