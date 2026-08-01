<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import SeatGrid from '../components/SeatGrid.vue'
import Tag from '../components/Tag.vue'
import { getShowById, getMovieById, getCampusById } from '../data/catalog'
import { formatDateTime, formatKhr } from '../lib/format'
import { useBookingStore } from '../stores/booking'

const props = defineProps({
  showId: { type: String, required: true },
})

const router = useRouter()
const booking = useBookingStore()

const show = computed(() => getShowById(props.showId))
const movie = computed(() => (show.value ? getMovieById(show.value.movieId) : null))
const campus = computed(() => (show.value ? getCampusById(show.value.campusId) : null))

watchEffect(() => {
  if (!show.value) return
  if (booking.selectedShowId !== show.value.id) booking.selectShow(show.value.id)
})

const canCheckout = computed(() => booking.selectedSeats.length > 0)
</script>

<template>
  <AppLayout>
    <div v-if="!show || !movie || !campus" class="surface-card p-6">
      <div class="text-lg font-semibold text-zinc-900 dark:text-white">Showtime not found</div>
      <div class="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        <RouterLink to="/" class="text-red-300 hover:text-red-200">Back to movies</RouterLink>
      </div>
    </div>

    <div v-else class="space-y-6">
      <div class="surface-card p-6">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div class="space-y-1">
            <div class="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Seat selection
            </div>
            <div class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              {{ movie.title }}
            </div>
            <div class="mt-2 flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <Tag>{{ campus.name }}</Tag>
              <Tag>{{ formatDateTime(show.startsAt) }}</Tag>
              <Tag>{{ formatKhr(show.priceKhr) }} / seat</Tag>
            </div>
          </div>

          <RouterLink
            :to="{ name: 'movie', params: { movieId: movie.id } }"
            class="inline-flex w-fit items-center justify-center rounded-xl border border-zinc-200 bg-white/90 px-4 py-2 text-sm text-zinc-800 shadow-sm shadow-black/5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
          >
            Change time
          </RouterLink>
        </div>
      </div>

      <SeatGrid :taken="booking.takenSeats" :selected="booking.selectedSeats" @toggle="booking.toggleSeat" />

      <div class="surface-card p-6">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="space-y-1">
            <div class="text-sm font-semibold text-zinc-900 dark:text-white">
              Selected seats:
              <span v-if="booking.selectedSeats.length" class="text-zinc-700 dark:text-zinc-200">
                {{ booking.selectedSeats.join(', ') }}
              </span>
              <span v-else class="text-zinc-500">none</span>
            </div>
            <div class="text-sm text-zinc-700 dark:text-zinc-300">
              Total:
              <span class="font-semibold text-zinc-900 dark:text-white">
                {{ formatKhr(booking.subtotalKhr) }}
              </span>
            </div>
          </div>

          <button
            type="button"
            class="inline-flex items-center justify-center rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-red-500/20 hover:bg-red-400 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-zinc-500 disabled:shadow-none"
            :disabled="!canCheckout"
            @click="router.push({ name: 'checkout' })"
          >
            Continue to payment
          </button>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

