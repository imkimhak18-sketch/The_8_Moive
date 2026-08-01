<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
</script>

<template>
  <AppLayout>
    <div class="surface-card p-6">
      <div class="text-lg font-semibold text-zinc-900 dark:text-white">Page not found</div>
      <div class="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        <RouterLink to="/" class="text-red-300 hover:text-red-200">Back to movies</RouterLink>
      </div>
    </div>
  </AppLayout>
</template>

