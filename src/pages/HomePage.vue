<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import MoviePoster from '../components/MoviePoster.vue'
import Tag from '../components/Tag.vue'
import HeroCarousel from '../components/HeroCarousel.vue'
import { movies, shows } from '../data/catalog'
import { formatDateTime } from '../lib/format'

const q = ref('')

const featuredSlides = computed(() =>
  movies.slice(0, 4).map((m) => ({
    id: m.id,
    movieId: m.id,
    title: m.title,
    accent: m.posterAccent,
    tagline: m.synopsis,
  })),
)

const filtered = computed(() => {
  const now = new Date()
  const query = q.value.trim().toLowerCase()
  const base = query
    ? movies.filter((m) => `${m.title} ${m.genre}`.toLowerCase().includes(query))
    : movies

  return base.map((m) => {
    const upcoming = shows.filter(
      (s) => s.movieId === m.id && new Date(s.startsAt).getTime() >= now.getTime(),
    )
    const next = upcoming[0] ?? null
    return { movie: m, upcomingCount: upcoming.length, next }
  })
})
</script>

<template>
  <AppLayout>
    <div class="flex flex-col gap-8">
      <!-- Hero trailer carousel -->
      <HeroCarousel :slides="featuredSlides" />

      <!-- Now showing list -->
      <div class="flex flex-col gap-4">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div class="space-y-1">
            <h1 class="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              Now showing
            </h1>
            <p class="text-sm text-zinc-600 dark:text-zinc-300">
              Pick a movie, choose campus & time, select seats, then pay online.
            </p>
          </div>

          <div class="w-full sm:w-80">
            <label class="sr-only" for="search">Search</label>
            <input
              id="search"
              v-model="q"
              type="text"
              placeholder="Search movies…"
              class="field-input w-full"
            />
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <RouterLink
            v-for="row in filtered"
            :key="row.movie.id"
            :to="{ name: 'movie', params: { movieId: row.movie.id } }"
            class="group surface-card p-4 transition hover:border-zinc-300 hover:bg-white dark:hover:border-white/30 dark:hover:bg-white/[0.06]"
          >
            <div class="flex gap-4">
              <MoviePoster
                :title="row.movie.title"
                :accent="row.movie.posterAccent"
                class="h-24 w-20 shrink-0"
              />

              <div class="min-w-0 flex-1">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="truncate text-base font-semibold text-zinc-900 dark:text-white">
                      {{ row.movie.title }}
                    </div>
                    <div class="mt-1 flex flex-wrap gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <Tag>{{ row.movie.genre }}</Tag>
                      <Tag>{{ row.movie.rating }}</Tag>
                      <Tag>{{ row.movie.durationMin }} min</Tag>
                    </div>
                  </div>
                </div>

                <div class="mt-3 text-xs text-zinc-600 dark:text-zinc-300">
                  <div v-if="row.next">
                    Next show:
                    <span class="font-medium text-zinc-900 dark:text-white">
                      {{ formatDateTime(row.next.startsAt) }}
                    </span>
                  </div>
                  <div v-else class="text-zinc-500">No upcoming shows</div>
                </div>

                <div class="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
                  {{ row.upcomingCount }} upcoming show{{ row.upcomingCount === 1 ? '' : 's' }}
                </div>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

