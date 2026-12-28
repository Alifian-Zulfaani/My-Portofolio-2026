<script setup lang="ts">
// ============================================================
// SCROLL TO TOP — Compact floating button stacked above chat widget
// - Only appears after scrolling down (> 320px)
// - Automatically hides while the AI chat panel is open
// - Respects prefers-reduced-motion & passive scroll listener
// ============================================================

const SCROLL_THRESHOLD = 320

const { t } = useLocale()
const isChatOpen = useState('portfolio-chat-open', () => false)
const isVisible = ref(false)

let ticking = false

const updateVisibility = () => {
  isVisible.value = window.scrollY > SCROLL_THRESHOLD
  ticking = false
}

const onScroll = () => {
  if (!ticking) {
    ticking = true
    window.requestAnimationFrame(updateVisibility)
  }
}

const scrollToTop = () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? 'auto' : 'smooth'
  })
}

onMounted(() => {
  updateVisibility()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out motion-reduce:transition-none"
    leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
    enter-from-class="opacity-0 translate-y-2 scale-90"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 translate-y-2 scale-90"
  >
    <button
      v-if="isVisible && !isChatOpen"
      type="button"
      :aria-label="t.scrollToTop.label"
      :title="t.scrollToTop.label"
      class="fixed bottom-[86px] right-[26px] z-30 flex size-10 items-center justify-center rounded-full border border-default bg-default/90 text-muted shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 cursor-pointer"
      @click="scrollToTop"
    >
      <UIcon
        name="i-lucide-arrow-up"
        class="size-4.5"
      />
    </button>
  </Transition>
</template>
