import { defineStore } from 'pinia'
import { getCampusById, getMovieById, getShowById, shows } from '../data/catalog'
import { allSeatIds } from '../lib/seats'
import { loadJson, saveJson } from '../lib/storage'
import { newId } from '../lib/ids'

const STORAGE_TAKEN = 'takenSeatsByShowId'
const STORAGE_BOOKINGS = 'bookings'

function normalizeSeatList(list) {
  const allowed = new Set(allSeatIds())
  return Array.from(new Set((list ?? []).filter((x) => allowed.has(x)))).sort()
}

export const useBookingStore = defineStore('booking', {
  state: () => ({
    selectedShowId: null,
    selectedSeats: [],
    customer: { name: '', email: '' },
  }),
  getters: {
    selectedShow(state) {
      if (!state.selectedShowId) return null
      return getShowById(state.selectedShowId)
    },
    selectedMovie() {
      return this.selectedShow ? getMovieById(this.selectedShow.movieId) : null
    },
    selectedCampus() {
      return this.selectedShow ? getCampusById(this.selectedShow.campusId) : null
    },
    takenSeatsByShowId() {
      return loadJson(STORAGE_TAKEN, {})
    },
    takenSeats() {
      if (!this.selectedShowId) return []
      const map = this.takenSeatsByShowId
      return normalizeSeatList(map[this.selectedShowId] ?? [])
    },
    isReadyForCheckout() {
      return Boolean(this.selectedShowId) && this.selectedSeats.length > 0
    },
    subtotalKhr() {
      const show = this.selectedShow
      if (!show) return 0
      return (show.priceKhr ?? 0) * this.selectedSeats.length
    },
    allShows() {
      return shows
    },
  },
  actions: {
    selectShow(showId) {
      const show = getShowById(showId)
      if (!show) return
      this.selectedShowId = showId
      this.selectedSeats = []
    },
    toggleSeat(seatId) {
      if (!this.selectedShowId) return
      if (this.takenSeats.includes(seatId)) return

      if (this.selectedSeats.includes(seatId)) {
        this.selectedSeats = this.selectedSeats.filter((s) => s !== seatId)
      } else {
        this.selectedSeats = normalizeSeatList([...this.selectedSeats, seatId])
      }
    },
    setCustomer(patch) {
      this.customer = { ...this.customer, ...(patch ?? {}) }
    },
    clearSelection() {
      this.selectedShowId = null
      this.selectedSeats = []
      this.customer = { name: '', email: '' }
    },
    confirmBooking(paymentMeta) {
      const show = this.selectedShow
      if (!show) throw new Error('No show selected')
      if (this.selectedSeats.length === 0) throw new Error('No seats selected')

      const takenMap = loadJson(STORAGE_TAKEN, {})
      const alreadyTaken = normalizeSeatList(takenMap[show.id] ?? [])
      const seats = this.selectedSeats.filter((s) => !alreadyTaken.includes(s))
      if (seats.length === 0) throw new Error('Selected seats are no longer available')

      const booking = {
        id: newId('booking'),
        createdAt: new Date().toISOString(),
        showId: show.id,
        seats: normalizeSeatList(seats),
        pricePerSeatKhr: show.priceKhr,
        totalKhr: show.priceKhr * seats.length,
        customer: {
          name: (this.customer.name || '').trim(),
          email: (this.customer.email || '').trim(),
        },
        payment: {
          method: paymentMeta?.method === 'qr' ? 'qr' : 'card',
          reference: (paymentMeta?.reference || '').trim() || null,
        },
      }

      takenMap[show.id] = normalizeSeatList([...alreadyTaken, ...booking.seats])
      saveJson(STORAGE_TAKEN, takenMap)

      const bookings = loadJson(STORAGE_BOOKINGS, [])
      saveJson(STORAGE_BOOKINGS, [booking, ...(Array.isArray(bookings) ? bookings : [])])

      this.selectedSeats = []

      return booking
    },
    getBookingById(bookingId) {
      const bookings = loadJson(STORAGE_BOOKINGS, [])
      if (!Array.isArray(bookings)) return null
      return bookings.find((b) => b?.id === bookingId) ?? null
    },
    listBookings() {
      const bookings = loadJson(STORAGE_BOOKINGS, [])
      return Array.isArray(bookings) ? bookings : []
    },
  },
})

