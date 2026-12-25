<script setup lang="ts">
// ============================================================
// LANDING HERO — Split-screen layout (LCP-optimized!)
// No opacity:0 hiding above-the-fold text or LCP hero image
// ============================================================

import type { Index_enCollectionItem, Index_idCollectionItem } from '@nuxt/content'

const { global } = useAppConfig()
const { t } = useLocale()

defineProps<{
  page: Index_enCollectionItem | Index_idCollectionItem
}>()
</script>

<template>
  <section class="relative overflow-hidden">
    <UContainer class="py-16 sm:py-20 lg:py-28">
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <!-- Left: Text Content -->
        <div class="order-2 lg:order-1">
          <p class="text-sm font-medium text-primary mb-2">
            {{ page.hero?.greeting || "👋 Hello, I'm" }}
          </p>

          <h1 class="text-3xl font-bold tracking-tight text-highlighted sm:text-4xl lg:text-5xl leading-tight">
            {{ global.name }}
            <span class="block text-primary">{{ global.role }}</span>
          </h1>

          <p class="mt-4 text-base text-muted leading-relaxed max-w-md sm:text-lg">
            {{ page.description }}
          </p>

          <!-- CTA Buttons -->
          <div
            v-if="page.hero?.links"
            class="mt-6 flex flex-wrap items-center gap-3"
          >
            <UButton
              v-for="(link, index) in page.hero.links"
              :key="index"
              v-bind="link"
              size="lg"
            />
            <UButton
              :color="global.available ? 'success' : 'error'"
              variant="soft"
              size="lg"
              class="gap-2"
              :to="global.available ? global.meetingLink : undefined"
              :disabled="!global.available"
              :label="global.available ? t.availability.available : t.availability.unavailable"
            >
              <template #leading>
                <AvailabilityBadge :available="global.available" />
              </template>
            </UButton>
          </div>

          <!-- Social Links -->
          <SocialLinks
            size="md"
            class="mt-5"
          />
        </div>

        <!-- Right: Profile Image (LCP element — visible immediately on SSR) -->
        <div class="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div class="relative">
            <!-- Gradient glow behind image -->
            <div class="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-xl" />
            <NuxtImg
              :src="global.picture?.light"
              :alt="global.picture?.alt"
              width="288"
              height="288"
              sizes="208px sm:256px lg:288px"
              format="webp"
              :quality="75"
              loading="eager"
              fetchpriority="high"
              decoding="sync"
              class="relative size-52 sm:size-64 lg:size-72 rounded-3xl object-cover shadow-2xl ring-2 ring-default/50 ring-offset-4 ring-offset-bg"
            />
          </div>
        </div>
      </div>
    </UContainer>

    <!-- Marquee Images (decorative) -->
    <div aria-hidden="true">
      <UMarquee
        pause-on-hover
        class="py-4 [--duration:40s] border-y border-default/50"
      >
        <NuxtImg
          v-for="(img, index) in page.hero?.images"
          :key="index"
          :src="img.src"
          :alt="img.alt"
          width="180"
          height="180"
          sizes="180px"
          format="webp"
          :quality="65"
          loading="lazy"
          decoding="async"
          class="rounded-lg aspect-square object-cover mx-1.5"
          :class="index % 2 === 0 ? '-rotate-1' : 'rotate-1'"
        />
      </UMarquee>
    </div>
  </section>
</template>
