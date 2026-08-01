<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import Tag from '../components/Tag.vue'
import { getCampusById, getMovieById, shows } from '../data/catalog'
import { formatDay, formatTime, formatKhr } from '../lib/format'
import { useBookingStore } from '../stores/booking'

const route = useRoute()
const router = useRouter()
const booking = useBookingStore()

const movieId = computed(() => String(route.params.movieId || ''))
const campusId = computed(() => String(route.params.campusId || ''))

const movie = computed(() => getMovieById(movieId.value))
const campus = computed(() => getCampusById(campusId.value))

const showsForCampus = computed(() => {
  const now = new Date()
  return shows.filter((s) => {
    if (s.movieId !== movieId.value) return false
    if (s.campusId !== campusId.value) return false
    return new Date(s.startsAt).getTime() >= now.getTime()
  })
})

const grouped = computed(() => {
  const days = new Map()
  for (const s of showsForCampus.value) {
    const day = formatDay(s.startsAt)
    if (!days.has(day)) days.set(day, [])
    days.get(day).push(s)
  }

  return Array.from(days.entries()).map(([day, items]) => ({
    day,
    items: items.sort((a, b) => a.startsAt.localeCompare(b.startsAt)),
  }))
})

function pickShow(showId) {
  booking.selectShow(showId)
  router.push({ name: 'seats', params: { showId } })
}
</script>

<template>
  <AppLayout>
    <div v-if="!movie || !campus" class="surface-card p-6">
      <div class="text-lg font-semibold text-zinc-900 dark:text-white">Showtimes not found</div>
      <div class="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        <RouterLink
          :to="{ name: 'movie', params: { movieId: movieId } }"
          class="text-red-300 hover:text-red-200"
        >
          Back to campuses
        </RouterLink>
      </div>
    </div>

    <div v-else class="space-y-6">
      <div class="surface-card p-6">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div class="space-y-1">
            <div class="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Choose time
            </div>
            <div class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              {{ movie.title }}
            </div>
            <div class="mt-1 flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <Tag>{{ campus.name }}</Tag>
            </div>
          </div>

          <RouterLink
            :to="{ name: 'movie', params: { movieId: movieId } }"
            class="inline-flex w-fit items-center justify-center rounded-xl border border-zinc-200 bg-white/90 px-4 py-2 text-sm text-zinc-800 shadow-sm shadow-black/5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
          >
            Change campus
          </RouterLink>
        </div>
      </div>

      <div class="space-y-4">
        <div v-if="grouped.length === 0" class="surface-card p-6">
          <div class="text-sm text-zinc-700 dark:text-zinc-300">
            No upcoming showtimes for this campus in the next 3 days.
          </div>
        </div>

        <div v-else class="surface-subtle p-5 space-y-4">
          <div
            v-for="day in grouped"
            :key="day.day"
            class="space-y-2"
          >
            <div
              class="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
            >
              {{ day.day }}
            </div>

            <div class="flex flex-wrap gap-2">
              <button
                v-for="s in day.items"
                :key="s.id"
                type="button"
                class="group inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/90 px-3 py-2 text-sm text-zinc-900 shadow-sm shadow-black/5 hover:border-zinc-300 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/10"
                @click="pickShow(s.id)"
              >
                <span class="font-semibold text-zinc-900 dark:text-white">
                  {{ formatTime(s.startsAt) }}
                </span>
                <span class="text-xs text-zinc-400">•</span>
                <span class="text-xs text-zinc-600 dark:text-zinc-300">
                  {{ formatKhr(s.priceKhr) }}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

