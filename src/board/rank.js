// Fractional rank strings, lexically ordered.
// Used to insert a card between two siblings without renumbering everyone.

const CODE_MIN = 'a'.charCodeAt(0)
const CODE_MAX = 'z'.charCodeAt(0)

export const midpoint = (lo, hi) => {
  if (!lo && !hi) return 'n'
  if (!lo) return prevOf(hi)
  if (!hi) return nextOf(lo)

  const len = Math.max(lo.length, hi.length)
  for (let i = 0; i < len; i++) {
    const a = lo.charCodeAt(i)
    const b = hi.charCodeAt(i)
    const mid = Math.floor((a + b) / 2)
    if (mid > a) {
      return lo.slice(0, i) + String.fromCharCode(mid)
    }
  }
  return lo
}

export const nextOf = (s) => {
  if (!s) return 'n'
  const last = s.charCodeAt(s.length - 1)
  if (last < CODE_MAX) {
    return s.slice(0, -1) + String.fromCharCode(last + 1)
  }
  return s.slice(0, -1) + 'a'
}

export const prevOf = (s) => {
  if (!s) return 'n'
  const last = s.charCodeAt(s.length - 1)
  if (last > CODE_MIN) {
    return s.slice(0, -1) + String.fromCharCode(last - 1)
  }
  return s.slice(0, -1) + 'z'
}

export const cmp = (a, b) => {
  if (a < b) return -1
  if (a > b) return 1
  return 0
}
