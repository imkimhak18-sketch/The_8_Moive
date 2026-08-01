<script setup>
import { RouterLink } from 'vue-router'
import Container from '../components/Container.vue'
import { useThemeStore } from '../stores/theme'

const theme = useThemeStore()
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-b from-zinc-50 via-zinc-100 to-zinc-50 text-zinc-900 transition-colors dark:from-zinc-950 dark:via-zinc-950 dark:to-black dark:text-zinc-100"
  >
    <header
      class="sticky top-0 z-20 border-b border-zinc-200/80 bg-zinc-50/90 backdrop-blur dark:border-white/10 dark:bg-zinc-950/80"
    >
      <Container class="flex h-16 items-center justify-between">
        <div class="flex items-center gap-3">
          <RouterLink to="/" class="group inline-flex items-center gap-2">
            <span
              class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-red-500/90 to-amber-400/80 text-sm font-black text-zinc-950 shadow-sm shadow-red-500/25"
            >
              8
            </span>
            <span
              class="text-sm font-semibold tracking-wide text-zinc-900 transition-colors group-hover:text-zinc-700 dark:text-zinc-100 dark:group-hover:text-white"
            >
              The 8 Movie
            </span>
          </RouterLink>
        </div>

        <nav class="flex items-center gap-2 text-sm">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm shadow-black/5 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
            @click="theme.toggle()"
          >
            <span v-if="theme.theme === 'dark'">☾ Dark</span>
            <span v-else>☼ Light</span>
          </button>

          <RouterLink
            to="/tickets"
            class="rounded-full px-3 py-1.5 text-zinc-700 transition hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
          >
            My tickets
          </RouterLink>
        </nav>
      </Container>
    </header>

    <main class="py-8">
      <Container>
        <slot />
      </Container>
    </main>

    <footer class="border-t border-zinc-200/80 bg-zinc-50/80 py-8 text-xs text-zinc-500 dark:border-white/10 dark:bg-zinc-950/80 dark:text-zinc-400">
      <Container>
        Demo booking flow (movies, campuses, seats, and online payment are mocked for now).
      </Container>
    </footer>
  </div>
</template>

