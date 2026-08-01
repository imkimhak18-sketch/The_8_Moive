<script setup>
import { computed, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import Tag from '../components/Tag.vue'
import { formatDateTime, formatKhr } from '../lib/format'
import { useBookingStore } from '../stores/booking'

const booking = useBookingStore()
const router = useRouter()

const busy = ref(false)
const err = ref('')

const show = computed(() => booking.selectedShow)
const movie = computed(() => booking.selectedMovie)
const campus = computed(() => booking.selectedCampus)

const name = ref(booking.customer.name)
const email = ref(booking.customer.email)

const method = ref('card') // 'card' | 'qr'

// Card fields
const cardNumber = ref('')
const cardExpiry = ref('')
const cardCvc = ref('')

// QR fields
const qrReference = ref('')

const canPayCard = computed(() => {
  if (!booking.isReadyForCheckout) return false
  if (!name.value.trim()) return false
  if (cardNumber.value.replace(/\s+/g, '').length < 12) return false
  if (cardExpiry.value.trim().length < 4) return false
  if (cardCvc.value.trim().length < 3) return false
  return true
})

const canPayQr = computed(() => {
  if (!booking.isReadyForCheckout) return false
  if (!name.value.trim()) return false
  if (!qrReference.value.trim()) return false
  return true
})

async function payWithCard() {
  err.value = ''
  if (!canPayCard.value) return
  busy.value = true
  try {
    booking.setCustomer({ name: name.value, email: email.value })

    // Mock payment delay
    await new Promise((r) => setTimeout(r, 700))

    const receipt = booking.confirmBooking({ method: 'card' })
    router.push({ name: 'confirmation', params: { bookingId: receipt.id } })
  } catch (e) {
    err.value = e?.message || 'Payment failed'
  } finally {
    busy.value = false
  }
}

async function payWithQr() {
  err.value = ''
  if (!canPayQr.value) return
  busy.value = true
  try {
    booking.setCustomer({ name: name.value, email: email.value })

    // Mock time to verify transaction with bank
    await new Promise((r) => setTimeout(r, 700))

    const receipt = booking.confirmBooking({
      method: 'qr',
      reference: qrReference.value,
    })
    router.push({ name: 'confirmation', params: { bookingId: receipt.id } })
  } catch (e) {
    err.value = e?.message || 'Payment failed'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <AppLayout>
    <div v-if="!show || !movie || !campus" class="surface-card p-6">
      <div class="text-lg font-semibold text-white">Nothing to checkout</div>
      <div class="mt-2 text-sm text-zinc-300">
        <RouterLink to="/" class="text-red-300 hover:text-red-200">Back to movies</RouterLink>
      </div>
    </div>

    <div v-else class="grid gap-6 lg:grid-cols-5">
      <section class="lg:col-span-3 space-y-6">
        <div class="surface-card p-6">
          <div class="text-lg font-semibold text-zinc-900 dark:text-white">Customer</div>
          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2">
              <span class="text-xs font-semibold text-zinc-400">Full name</span>
              <input
                v-model="name"
                type="text"
                placeholder="Your name"
                class="field-input"
              />
            </label>
            <label class="grid gap-2">
              <span class="text-xs font-semibold text-zinc-400">Email (optional)</span>
              <input
                v-model="email"
                type="email"
                placeholder="you@example.com"
                class="field-input"
              />
            </label>
          </div>
        </div>

        <div class="surface-card p-6">
          <div class="flex items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Online payment
              </div>
              <div class="text-lg font-semibold text-zinc-900 dark:text-white">
                Choose how to pay
              </div>
            </div>
            <span class="text-xs text-zinc-500">Demo only — no real charges</span>
          </div>

          <!-- Method tabs -->
          <div class="mt-4 inline-flex rounded-full border border-zinc-200 bg-zinc-100/80 p-1 text-xs text-zinc-600 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:shadow-none">
            <button
              type="button"
              class="rounded-full px-3 py-1.5 transition"
              :class="method === 'card' ? 'bg-white text-zinc-900 shadow-sm shadow-black/5 dark:bg-white text-zinc-900' : 'bg-transparent'"
              @click="method = 'card'"
            >
              Credit / Debit card
            </button>
            <button
              type="button"
              class="rounded-full px-3 py-1.5 transition"
              :class="method === 'qr' ? 'bg-white text-zinc-900 shadow-sm shadow-black/5 dark:bg-white text-zinc-900' : 'bg-transparent'"
              @click="method = 'qr'"
            >
              QR code
            </button>
          </div>

          <!-- Card payment -->
          <div v-if="method === 'card'" class="mt-4 grid gap-4">
            <label class="grid gap-2">
              <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Card number</span>
              <input
                v-model="cardNumber"
                inputmode="numeric"
                autocomplete="cc-number"
                placeholder="1234 5678 9012 3456"
                class="field-input"
              />
            </label>

            <div class="grid gap-4 sm:grid-cols-2">
              <label class="grid gap-2">
                <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Expiry</span>
                <input
                  v-model="cardExpiry"
                  inputmode="numeric"
                  autocomplete="cc-exp"
                  placeholder="MM/YY"
                  class="field-input"
                />
              </label>
              <label class="grid gap-2">
                <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">CVC</span>
                <input
                  v-model="cardCvc"
                  inputmode="numeric"
                  autocomplete="cc-csc"
                  placeholder="123"
                  class="field-input"
                />
              </label>
            </div>
          </div>

          <!-- QR payment -->
          <div v-else class="mt-4 grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div class="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-4 text-center dark:border-white/20 dark:bg-zinc-900/60">
              <div class="grid h-40 w-40 place-items-center rounded-xl bg-white shadow-md shadow-black/20">
                <div class="h-24 w-24 bg-[radial-gradient(circle_at_0_0,#000_0,transparent_40%),radial-gradient(circle_at_100%_0,#000_0,transparent_40%),radial-gradient(circle_at_0_100%,#000_0,transparent_40%),radial-gradient(circle_at_100%_100%,#000_0,transparent_40%),repeating-linear-gradient(45deg,#000_0,#000_2px,transparent_2px,transparent_4px)]" />
              </div>
              <div class="text-xs text-zinc-600 dark:text-zinc-300 max-w-xs">
                Scan with your banking app to pay
                <span class="font-semibold">{{ formatKhr(booking.subtotalKhr) }}</span>.
              </div>
            </div>

            <div class="space-y-3">
              <p class="text-xs text-zinc-600 dark:text-zinc-300">
                After you complete the transfer in your banking app, paste the transaction ID or reference number here so we can match your payment.
              </p>
              <label class="grid gap-2">
                <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Bank transaction / reference ID
                </span>
                <input
                  v-model="qrReference"
                  type="text"
                  placeholder="e.g. ABA123456789"
                  class="field-input"
                />
              </label>
            </div>
          </div>

          <div v-if="err" class="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-200">
            {{ err }}
          </div>

          <div class="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <RouterLink
              :to="{ name: 'seats', params: { showId: booking.selectedShowId } }"
              class="inline-flex w-fit items-center justify-center rounded-xl border border-zinc-200 bg-white/90 px-4 py-2 text-sm text-zinc-800 shadow-sm shadow-black/5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              Back to seats
            </RouterLink>

            <button
              v-if="method === 'card'"
              type="button"
              class="inline-flex items-center justify-center rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-red-500/20 hover:bg-red-400 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-zinc-500 disabled:shadow-none"
              :disabled="!canPayCard || busy"
              @click="payWithCard"
            >
              <span v-if="busy">Processing…</span>
              <span v-else>Pay {{ formatKhr(booking.subtotalKhr) }}</span>
            </button>
            <button
              v-else
              type="button"
              class="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-500/20 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-zinc-500 disabled:shadow-none"
              :disabled="!canPayQr || busy"
              @click="payWithQr"
            >
              <span v-if="busy">Verifying…</span>
              <span v-else>Confirm QR payment</span>
            </button>
          </div>
        </div>
      </section>

      <aside class="lg:col-span-2 space-y-4">
        <div class="surface-card p-6">
          <div class="text-sm font-semibold text-white">Order summary</div>

          <div class="mt-3 space-y-2 text-sm text-zinc-300">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="font-semibold text-white">{{ movie.title }}</div>
                <div class="mt-1 flex flex-wrap gap-2 text-xs text-zinc-400">
                  <Tag>{{ campus.name }}</Tag>
                  <Tag>{{ formatDateTime(show.startsAt) }}</Tag>
                </div>
              </div>
            </div>

            <div class="mt-3">
              Seats:
              <span class="text-white">{{ booking.selectedSeats.join(', ') }}</span>
            </div>

            <div class="flex items-center justify-between">
              <div class="text-zinc-400">Price / seat</div>
              <div class="text-white">{{ formatKhr(show.priceKhr) }}</div>
            </div>
            <div class="flex items-center justify-between border-t border-white/10 pt-3">
              <div class="font-semibold text-zinc-200">Total</div>
              <div class="font-semibold text-white">{{ formatKhr(booking.subtotalKhr) }}</div>
            </div>
          </div>
        </div>

        <div class="surface-subtle p-6 text-xs text-zinc-500 dark:text-zinc-400">
          This is a demo “online payment” screen. To connect real payments later, we can integrate a provider (Stripe, ABA PayWay, etc.) with a backend.
        </div>
      </aside>
    </div>
  </AppLayout>
</template>

