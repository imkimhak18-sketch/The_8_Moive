<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import MoviePoster from '../components/MoviePoster.vue'
import Tag from '../components/Tag.vue'
import { campuses, getMovieById, shows } from '../data/catalog'
import { formatDateTime } from '../lib/format'

const route = useRoute()
const router = useRouter()

const movieId = computed(() => String(route.params.movieId || ''))
const movie = computed(() => getMovieById(movieId.value))

const campusesWithUpcoming = computed(() => {
  const now = new Date()
  const byCampusId = new Map()

  for (const s of shows) {
    if (s.movieId !== movieId.value) continue
    const starts = new Date(s.startsAt)
    if (starts.getTime() < now.getTime()) continue

    const existing = byCampusId.get(s.campusId)
    if (!existing || starts < existing.nextStartsAt) {
      byCampusId.set(s.campusId, {
        campus: campuses.find((c) => c.id === s.campusId),
        nextStartsAt: starts,
        count: (existing?.count ?? 0) + 1,
      })
    } else {
      existing.count += 1
    }
  }

  return Array.from(byCampusId.values())
    .filter((x) => x.campus)
    .sort((a, b) => a.campus.name.localeCompare(b.campus.name))
})

function goToCampus(campusId) {
  router.push({ name: 'movieTimes', params: { movieId: movieId.value, campusId } })
}
</script>

<template>
  <AppLayout>
    <div v-if="!movie" class="surface-card p-6">
      <div class="text-lg font-semibold text-zinc-900 dark:text-white">Movie not found</div>
      <div class="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        <RouterLink to="/" class="text-red-300 hover:text-red-200">Back to movies</RouterLink>
      </div>
    </div>

    <div v-else class="space-y-6">
      <div class="flex flex-col gap-4 surface-card p-6 sm:flex-row">
        <MoviePoster :title="movie.title" :accent="movie.posterAccent" class="h-44 w-32 shrink-0" />

        <div class="min-w-0 flex-1">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div class="min-w-0">
              <h1
                class="truncate text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white"
              >
                {{ movie.title }}
              </h1>
              <div class="mt-2 flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <Tag>{{ movie.genre }}</Tag>
                <Tag>{{ movie.rating }}</Tag>
                <Tag>{{ movie.durationMin }} min</Tag>
              </div>
            </div>

            <RouterLink
              to="/"
              class="inline-flex w-fit items-center justify-center rounded-xl border border-zinc-200 bg-white/90 px-4 py-2 text-sm text-zinc-800 shadow-sm shadow-black/5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              Browse more
            </RouterLink>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {{ movie.synopsis }}
          </p>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-lg font-semibold text-zinc-900 dark:text-white">Choose campus</h2>

        <div v-if="campusesWithUpcoming.length === 0" class="surface-card p-6">
          <div class="text-sm text-zinc-700 dark:text-zinc-300">
            No upcoming showtimes for this movie in the next 3 days.
          </div>
        </div>

        <div v-else class="grid gap-4 sm:grid-cols-2">
          <button
            v-for="item in campusesWithUpcoming"
            :key="item.campus.id"
            type="button"
            class="surface-subtle flex flex-col items-start gap-2 p-5 text-left transition hover:border-zinc-300 hover:bg-white dark:hover:border-white/20 dark:hover:bg-white/10"
            @click="goToCampus(item.campus.id)"
          >
            <div class="text-sm font-semibold text-zinc-900 dark:text-white">
              {{ item.campus.name }}
            </div>
            <div class="text-xs text-zinc-500">
              {{ item.campus.address }}
            </div>
            <div class="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
              Next show:
              <span class="font-medium text-zinc-900 dark:text-white">
                {{ formatDateTime(item.nextStartsAt.toISOString()) }}
              </span>
            </div>
            <div class="text-xs text-zinc-500 dark:text-zinc-400">
              {{ item.count }} show{{ item.count === 1 ? '' : 's' }} in the next 3 days
            </div>
          </button>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

