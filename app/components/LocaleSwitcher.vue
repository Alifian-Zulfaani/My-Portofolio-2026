<script setup lang="ts">
// ============================================================
// LOCALE SWITCHER — Compact EN | ID toggle for AppNavbar
// Accessible button group with aria-pressed state
// ============================================================

const { locale, t, setLocale } = useLocale()
</script>

<template>
  <div
    role="group"
    :aria-label="t.locale.switcherLabel"
    class="inline-flex items-center rounded-full border border-default bg-elevated/60 p-0.5 text-[11px] font-semibold"
  >
    <button
      type="button"
      :aria-pressed="locale === 'en'"
      class="rounded-full px-2 py-1 leading-none transition-colors cursor-pointer"
      :class="locale === 'en' ? 'bg-primary text-white shadow-xs' : 'text-muted hover:text-highlighted'"
      @click="setLocale('en')"
    >
      EN
    </button>
    <button
      type="button"
      :aria-pressed="locale === 'id'"
      class="rounded-full px-2 py-1 leading-none transition-colors cursor-pointer"
      :class="locale === 'id' ? 'bg-primary text-white shadow-xs' : 'text-muted hover:text-highlighted'"
      @click="setLocale('id')"
    >
      ID
    </button>
  </div>
</template>
