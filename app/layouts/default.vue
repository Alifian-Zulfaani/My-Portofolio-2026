<script setup lang="ts">
// ============================================================
// DEFAULT LAYOUT — Wrapper untuk semua halaman
// ============================================================

const navLinks = useNavLinks()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Sticky Navbar -->
    <AppNavbar :links="navLinks" />

    <!-- Page Content -->
    <div class="flex-1">
      <slot />
    </div>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>
