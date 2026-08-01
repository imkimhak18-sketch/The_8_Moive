import { currency } from '../data/catalog'

export function formatKhr(amount) {
  const n = Number(amount || 0)
  const s = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(n)
  return `${currency.symbol}${s}`
}

export function formatDateTime(iso) {
  const d = new Date(iso)
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

export function formatTime(iso) {
  const d = new Date(iso)
  return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(d)
}

export function formatDay(iso) {
  const d = new Date(iso)
  return new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: '2-digit' }).format(d)
}

