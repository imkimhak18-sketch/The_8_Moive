<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import Tag from '../components/Tag.vue'
import { getCampusById, getMovieById, getShowById } from '../data/catalog'
import { formatDateTime, formatKhr } from '../lib/format'
import { useBookingStore } from '../stores/booking'

const booking = useBookingStore()

const items = computed(() => {
  return booking.listBookings().map((b) => {
    const show = getShowById(b.showId)
    const movie = show ? getMovieById(show.movieId) : null
    const campus = show ? getCampusById(show.campusId) : null
    return { booking: b, show, movie, campus }
  })
})
</script>

<template>
  <AppLayout>
    <div class="flex flex-col gap-6">
      <div class="flex items-end justify-between gap-4">
        <div>
          <h1 class="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">My tickets</h1>
          <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Your saved bookings on this device.</p>
        </div>
        <RouterLink
          to="/"
          class="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white/90 px-4 py-2 text-sm text-zinc-800 shadow-sm shadow-black/5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
        >
          Browse movies
        </RouterLink>
      </div>

      <div v-if="items.length === 0" class="surface-card p-6">
        <div class="text-sm text-zinc-600 dark:text-zinc-300">No bookings yet.</div>
      </div>

      <div v-else class="grid gap-4">
        <div
          v-for="row in items"
          :key="row.booking.id"
          class="surface-card p-6"
        >
          <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div class="min-w-0">
              <div class="text-base font-semibold text-white">
                {{ row.movie?.title || 'Unknown movie' }}
              </div>
              <div class="mt-2 flex flex-wrap gap-2 text-xs text-zinc-400" v-if="row.show && row.campus">
                <Tag>{{ row.campus.name }}</Tag>
                <Tag>{{ formatDateTime(row.show.startsAt) }}</Tag>
              </div>
              <div class="mt-2 text-sm text-zinc-300">
                Seats: <span class="font-semibold text-white">{{ row.booking.seats.join(', ') }}</span>
              </div>
              <div class="mt-1 text-sm text-zinc-300">
                Paid: <span class="font-semibold text-white">{{ formatKhr(row.booking.totalKhr) }}</span>
              </div>
              <div class="mt-2 text-xs text-zinc-500 font-mono">ID: {{ row.booking.id }}</div>
            </div>

            <RouterLink
              :to="{ name: 'confirmation', params: { bookingId: row.booking.id } }"
              class="inline-flex w-fit items-center justify-center rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-400"
            >
              View
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

