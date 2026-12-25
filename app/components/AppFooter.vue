<script setup lang="ts">
// ============================================================
// APP FOOTER — 3-column layout (locale-aware EN/ID)
// ============================================================

const { global } = useAppConfig()
const { t } = useLocale()
const navLinks = useNavLinks()
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-default bg-elevated/30">
    <UContainer>
      <!-- 3-Column Grid -->
      <div class="grid grid-cols-1 gap-8 py-12 sm:grid-cols-3">
        <!-- Col 1: Branding -->
        <div>
          <NuxtLink
            to="/"
            class="flex items-center gap-2 font-semibold text-highlighted"
          >
            <UIcon
              name="i-lucide-code-2"
              class="size-5 text-primary"
            />
            {{ global.name }}
          </NuxtLink>
          <p class="mt-3 text-sm text-muted leading-relaxed">
            {{ t.footer.tagline }}
          </p>
        </div>

        <!-- Col 2: Quick Links -->
        <div>
          <h3 class="text-sm font-semibold text-highlighted mb-4">
            {{ t.footer.quickLinks }}
          </h3>
          <nav
            :aria-label="t.nav.quickLinksAria"
            class="flex flex-col gap-2"
          >
            <NuxtLink
              v-for="link in navLinks"
              :key="String(link.to)"
              :to="link.to"
              class="text-sm text-muted transition-colors hover:text-primary"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>
        </div>

        <!-- Col 3: Connect -->
        <div>
          <h3 class="text-sm font-semibold text-highlighted mb-4">
            {{ t.footer.connect }}
          </h3>
          <SocialLinks size="sm" />
          <a
            :href="`mailto:${global.email}`"
            class="mt-3 inline-block text-sm text-muted transition-colors hover:text-primary"
          >
            {{ global.email }}
          </a>
        </div>
      </div>

      <!-- Bottom Bar: Credits -->
      <div class="border-t border-default py-6">
        <p class="text-center text-xs text-muted">
          {{ t.footer.credits(currentYear) }}
        </p>
      </div>
    </UContainer>
  </footer>
</template>
