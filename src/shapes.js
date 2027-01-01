// What the dots draw for each project. Each function gets a cell on a grid and
// returns null (empty) or [tone, highlighted], where tone runs from 0 (blue) to 1 (sky).

const within = (v, a, b) => v >= a && v < b

// A voice recording, with the vague phrase picked out.
const voice = ({ c, u, v }) => {
  if (c % 2) return null
  const k = c / 2
  const level = 0.12 + Math.abs(Math.sin(k * 0.9) * Math.cos(k * 0.23 + 1)) * 0.86
  return Math.abs(v - 0.5) * 2 < level ? [0.55 + level * 0.4, within(u, 0.1, 0.34)] : null
}

// A table with a few bad cells.
const bad = ['1,1', '3,2', '0,3', '2,4']
const table = ({ c, r, cols, rows }) => {
  const w = Math.floor(cols / 4)
  const count = Math.min(8, Math.floor((rows + 1) / 4))
  const top = Math.floor((rows + 1 - count * 4) / 2)
  const row = Math.floor((r - top) / 4)
  const col = Math.floor(c / w)
  if (r < top || col > 3 || c % w === w - 1 || (r - top) % 4 === 3 || row >= count) return null
  return [row === 0 ? 1 : 0.35, bad.includes(`${col},${row}`)]
}

// Two functions written differently, ending in the same result.
const left = [[0, 0.8], [0.14, 0.45], [0.14, 0.75], [0.28, 0.65], [0.14, 0.6]]
const right = [[0, 0.9], [0.14, 0.7], null, null, [0.14, 0.6]]
const code = ({ u, v, r, rows }) => {
  const line = Math.floor((v - 0.12) / 0.16)
  const start = Math.ceil((0.12 + line * 0.16) * rows - 0.5)
  if (line < 0 || line > 4 || r - start >= 2) return null
  const span = (u < 0.5 ? left : right)[line]
  const x = (u % 0.5) * 2
  return span && within(x, span[0], span[1]) ? [line === 0 ? 1 : 0.5, line === 4] : null
}

// Average wait for three schedulers: shortest remaining time, the model, round robin.
const waits = [0.48, 0.5, 1]
const bars = ({ u, v }) => {
  const i = Math.floor((v - 0.1) / 0.28)
  if (!waits[i] || (v - 0.1) % 0.28 > 0.17) return null
  return u <= waits[i] ? [i === 2 ? 0.3 : 0.8, i === 1] : null
}

// The glass of tea from the poster.
const tea = ({ x, y }) => {
  if (y < -0.3) {
    const sway = 0.07 * Math.sin(y * 9)
    return y > -0.95 && (Math.abs(x - 0.18 - sway) < 0.06 || Math.abs(x + 0.18 - sway) < 0.06) ? [0.7, false] : null
  }
  if (y < -0.2 || y > 0.9) return null
  return Math.abs(x) < 0.56 - 0.17 * (y + 0.2) ? [1, y > 0.06] : null
}

// A portrait with an altered strip that has slipped out of place.
const face = ({ x, y }) => {
  const strip = within(y, -0.42, -0.14)
  const hx = strip ? x - 0.2 : x
  if ((hx / 0.42) ** 2 + ((y + 0.32) / 0.56) ** 2 < 1) return [y < -0.6 ? 0.1 : 1, strip]
  return y > 0.36 && (x / 0.95) ** 2 + ((y - 1.1) / 0.72) ** 2 < 1 ? [0.35, false] : null
}

export const shapes = { voice, table, code, bars, tea, face }
