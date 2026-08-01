import { defineStore } from 'pinia'

const STORAGE_KEY = 'the8movie.theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light'
  }
  return 'dark'
}

function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.dataset.theme = theme
}

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: getInitialTheme(),
  }),
  actions: {
    init() {
      applyThemeToDocument(this.theme)
    },
    setTheme(next) {
      if (next !== 'light' && next !== 'dark') return
      this.theme = next
      applyThemeToDocument(this.theme)
      try {
        localStorage.setItem(STORAGE_KEY, this.theme)
      } catch {
        // ignore
      }
    },
    toggle() {
      this.setTheme(this.theme === 'dark' ? 'light' : 'dark')
    },
  },
})

