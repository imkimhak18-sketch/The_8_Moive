const todayAt = (baseDate, hh, mm) => {
  const d = new Date(baseDate)
  d.setHours(hh, mm, 0, 0)
  return d
}

const dateKey = (d) => {
  const yyyy = String(d.getFullYear())
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}${mm}${dd}`
}

const timeKey = (d) => `${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`

export const campuses = [
  { id: 'Mean Chey', name: 'Mean Chey', address: 'Campus 1' },
  { id: 'Toul Kork', name: 'Toul Kork', address: 'Campus 2' },
  { id: 'Sothormuk', name: 'Sothormuk', address: 'Campus 3' },
]

export const movies = [
  {
    id: 'shadow-market',
    title: 'Shadow Market',
    genre: 'Thriller',
    durationMin: 112,
    rating: 'PG-13',
    synopsis:
      'An undercover journalist infiltrates a night bazaar hiding a dangerous secret network.',
    posterAccent: 'from-slate-600/30 via-gray-700/20 to-zinc-800/20',
  },
  {
    id: 'neon-drift',
    title: 'Neon Drift',
    genre: 'Sci-Fi',
    durationMin: 118,
    rating: 'PG-13',
    synopsis:
      'In a future megacity, a hacker discovers her memories have been programmed.',
    posterAccent: 'from-cyan-500/30 via-blue-500/20 to-purple-500/20',
  },
  {
    id: 'golden-pagoda',
    title: 'Golden Pagoda',
    genre: 'Adventure',
    durationMin: 124,
    rating: 'PG',
    synopsis:
      'A group of students follow an ancient map leading to a forgotten temple.',
    posterAccent: 'from-yellow-500/30 via-amber-400/20 to-orange-300/20',
  },
  {
    id: 'rainy-season',
    title: 'Rainy Season',
    genre: 'Drama',
    durationMin: 109,
    rating: 'PG',
    synopsis:
      'A teacher in a rural town rebuilds hope during the longest monsoon in decades.',
    posterAccent: 'from-blue-400/30 via-sky-500/20 to-indigo-400/20',
  },
  {
    id: 'pixel-heroes',
    title: 'Pixel Heroes',
    genre: 'Animation',
    durationMin: 97,
    rating: 'PG',
    synopsis:
      'Two gamers are pulled inside an 8-bit world and must finish the game to escape.',
    posterAccent: 'from-green-400/30 via-lime-400/20 to-emerald-500/20',
  },
  {
    id: 'crimson-oath',
    title: 'Crimson Oath',
    genre: 'Historical',
    durationMin: 131,
    rating: 'PG-13',
    synopsis:
      'Warriors swear loyalty to a kingdom facing betrayal from within the palace.',
    posterAccent: 'from-red-600/30 via-rose-500/20 to-pink-400/20',
  },
  {
    id: 'coffee-before-dawn',
    title: 'Coffee Before Dawn',
    genre: 'Romance',
    durationMin: 103,
    rating: 'PG',
    synopsis:
      'A barista and a taxi driver share conversations every morning before sunrise.',
    posterAccent: 'from-amber-500/30 via-orange-400/20 to-yellow-300/20',
  },
  {
    id: 'the-lighthouse-keeper',
    title: 'The Lighthouse Keeper',
    genre: 'Mystery',
    durationMin: 111,
    rating: 'PG-13',
    synopsis:
      'A new caretaker uncovers strange signals coming from the sea each night.',
    posterAccent: 'from-sky-500/30 via-blue-600/20 to-indigo-700/20',
  },
  {
    id: 'quantum-ticket',
    title: 'Quantum Ticket',
    genre: 'Sci-Fi',
    durationMin: 116,
    rating: 'PG-13',
    synopsis:
      'A commuter finds a train ticket that sends him to different timelines.',
    posterAccent: 'from-purple-500/30 via-indigo-500/20 to-violet-600/20',
  },
  {
    id: 'street-chefs',
    title: 'Street Chefs',
    genre: 'Comedy',
    durationMin: 99,
    rating: 'PG',
    synopsis:
      'Rival food vendors compete in a city festival that turns into friendship.',
    posterAccent: 'from-orange-500/30 via-red-400/20 to-yellow-400/20',
  },
  {
    id: 'iron-guardian',
    title: 'Iron Guardian',
    genre: 'Action',
    durationMin: 120,
    rating: 'PG-13',
    synopsis:
      'A retired soldier protects a village from a powerful private army.',
    posterAccent: 'from-gray-500/30 via-slate-600/20 to-stone-700/20',
  },
  {
    id: 'whispers-in-the-library',
    title: 'Whispers in the Library',
    genre: 'Horror',
    durationMin: 104,
    rating: 'PG-13',
    synopsis:
      'Students studying late discover the library keeps memories of past readers.',
    posterAccent: 'from-violet-600/30 via-purple-700/20 to-black/20',
  },
  {
    id: 'summer-kites',
    title: 'Summer Kites',
    genre: 'Family',
    durationMin: 95,
    rating: 'G',
    synopsis:
      'Children in a riverside town prepare for a kite festival that reunites families.',
    posterAccent: 'from-sky-300/30 via-blue-300/20 to-cyan-200/20',
  },
  {
    id: 'code-zero',
    title: 'Code Zero',
    genre: 'Thriller',
    durationMin: 113,
    rating: 'PG-13',
    synopsis:
      'A cybersecurity student races to stop a virus shutting down the country’s network.',
    posterAccent: 'from-green-500/30 via-emerald-500/20 to-teal-500/20',
  },
  {
    id: 'echoes-of-yesterday',
    title: 'Echoes of Yesterday',
    genre: 'Drama',
    durationMin: 121,
    rating: 'PG',
    synopsis:
      'A woman discovers old cassette tapes recorded by her late father.',
    posterAccent: 'from-rose-300/30 via-pink-400/20 to-red-300/20',
  },

]

const SHOW_SLOTS = [
  { hh: 10, mm: 0 },
  { hh: 13, mm: 30 },
  { hh: 16, mm: 30 },
  { hh: 19, mm: 30 },
]

export const currency = { code: 'KHR', symbol: '៛' }

export function buildShows({ days = 3, now = new Date() } = {}) {
  const shows = []
  const base = new Date(now)
  base.setHours(0, 0, 0, 0)

  for (let dayOffset = 0; dayOffset < days; dayOffset++) {
    const day = new Date(base)
    day.setDate(base.getDate() + dayOffset)

    for (const campus of campuses) {
      for (const movie of movies) {
        for (const slot of SHOW_SLOTS) {
          const startsAt = todayAt(day, slot.hh, slot.mm)
          const id = `${movie.id}-${campus.id}-${dateKey(startsAt)}-${timeKey(startsAt)}`
          const priceKhr = slot.hh >= 18 ? 22000 : 18000

          shows.push({
            id,
            movieId: movie.id,
            campusId: campus.id,
            startsAt: startsAt.toISOString(),
            priceKhr,
          })
        }
      }
    }
  }

  return shows.sort((a, b) => a.startsAt.localeCompare(b.startsAt))
}

export const shows = buildShows()

export function getMovieById(movieId) {
  return movies.find((m) => m.id === movieId) ?? null
}

export function getCampusById(campusId) {
  return campuses.find((c) => c.id === campusId) ?? null
}

export function getShowById(showId) {
  return shows.find((s) => s.id === showId) ?? null
}

