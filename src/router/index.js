import { createRouter, createWebHistory } from 'vue-router'
import { useBookingStore } from '../stores/booking'

const HomePage = () => import('../pages/HomePage.vue')
const MoviePage = () => import('../pages/MoviePage.vue')
const MovieTimesPage = () => import('../pages/MovieTimesPage.vue')
const SeatsPage = () => import('../pages/SeatsPage.vue')
const CheckoutPage = () => import('../pages/CheckoutPage.vue')
const ConfirmationPage = () => import('../pages/ConfirmationPage.vue')
const TicketsPage = () => import('../pages/TicketsPage.vue')
const NotFoundPage = () => import('../pages/NotFoundPage.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/movie/:movieId', name: 'movie', component: MoviePage, props: true },
    {
      path: '/movie/:movieId/campus/:campusId',
      name: 'movieTimes',
      component: MovieTimesPage,
      props: true,
    },
    { path: '/seats/:showId', name: 'seats', component: SeatsPage, props: true },
    { path: '/checkout', name: 'checkout', component: CheckoutPage },
    {
      path: '/confirmation/:bookingId',
      name: 'confirmation',
      component: ConfirmationPage,
      props: true,
    },
    { path: '/tickets', name: 'tickets', component: TicketsPage },
    { path: '/:pathMatch(.*)*', name: 'notFound', component: NotFoundPage },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const booking = useBookingStore()

  if (to.name === 'checkout') {
    if (!booking.selectedShowId) return { name: 'home' }
    if (booking.selectedSeats.length === 0) return { name: 'seats', params: { showId: booking.selectedShowId } }
  }
})

export default router

