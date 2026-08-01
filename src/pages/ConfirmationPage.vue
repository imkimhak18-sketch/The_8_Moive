<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import Tag from '../components/Tag.vue'
import { getCampusById, getMovieById, getShowById } from '../data/catalog'
import { formatDateTime, formatKhr } from '../lib/format'
import { useBookingStore } from '../stores/booking'

const props = defineProps({
  bookingId: { type: String, required: true },
})

const booking = useBookingStore()
const receipt = computed(() => booking.getBookingById(props.bookingId))
const show = computed(() => (receipt.value ? getShowById(receipt.value.showId) : null))
const movie = computed(() => (show.value ? getMovieById(show.value.movieId) : null))
const campus = computed(() => (show.value ? getCampusById(show.value.campusId) : null))
</script>

<template>
  <AppLayout>
    <div v-if="!receipt" class="surface-card p-6">
      <div class="text-lg font-semibold text-white">Booking not found</div>
      <div class="mt-2 text-sm text-zinc-300">
        <RouterLink to="/tickets" class="text-red-300 hover:text-red-200">Go to My tickets</RouterLink>
      </div>
    </div>

    <div v-else class="space-y-6">
      <div class="surface-card p-6">
        <div class="text-xs font-semibold uppercase tracking-wide text-zinc-400">Payment successful</div>
        <h1 class="mt-2 text-2xl font-semibold tracking-tight text-white">Your seats are booked</h1>
        <p class="mt-2 text-sm text-zinc-300">
          Booking ID: <span class="font-mono text-zinc-200">{{ receipt.id }}</span>
        </p>
        <p class="mt-1 text-xs text-zinc-400">
          Paid with
          <span class="font-semibold text-zinc-200">
            {{ receipt.payment?.method === 'qr' ? 'QR code' : 'credit / debit card' }}
          </span>
          <span v-if="receipt.payment?.method === 'qr' && receipt.payment?.reference">
            — ref:
            <span class="font-mono text-zinc-300">{{ receipt.payment.reference }}</span>
          </span>
        </p>
      </div>

      <div class="grid gap-4 lg:grid-cols-3">
        <div class="surface-card p-6 lg:col-span-2">
          <div class="text-sm font-semibold text-white">Ticket details</div>

          <div class="mt-3 space-y-2 text-sm text-zinc-300">
            <div class="flex flex-wrap gap-2 text-xs text-zinc-400" v-if="movie && campus && show">
              <Tag>{{ movie.title }}</Tag>
              <Tag>{{ campus.name }}</Tag>
              <Tag>{{ formatDateTime(show.startsAt) }}</Tag>
            </div>

            <div class="mt-2">
              Seats: <span class="font-semibold text-white">{{ receipt.seats.join(', ') }}</span>
            </div>
            <div>
              Total paid: <span class="font-semibold text-white">{{ formatKhr(receipt.totalKhr) }}</span>
            </div>
            <div class="text-xs text-zinc-500">
              Customer: {{ receipt.customer?.name || '—' }} {{ receipt.customer?.email ? `(${receipt.customer.email})` : '' }}
            </div>
          </div>
        </div>

        <div class="surface-subtle p-6">
          <div class="text-sm font-semibold text-white">Next</div>
          <div class="mt-4 flex flex-col gap-2">
            <RouterLink
              to="/tickets"
              class="inline-flex items-center justify-center rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white hover:bg-red-400"
            >
              View My tickets
            </RouterLink>
            <RouterLink
              to="/"
              class="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-zinc-200 hover:bg-white/10 hover:text-white"
            >
              Book another movie
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

