export const SEAT_ROWS = 'ABCDEFGHIJ'.split('')
export const SEAT_COLS = Array.from({ length: 12 }, (_, i) => i + 1)

export function seatId(row, col) {
  return `${row}${col}`
}

export function allSeatIds() {
  const ids = []
  for (const r of SEAT_ROWS) {
    for (const c of SEAT_COLS) ids.push(seatId(r, c))
  }
  return ids
}

