import { useEffect, useRef } from 'react'
import { shapes } from './shapes.js'

// Data points that start scattered and settle into an ordered grid.
// Picking a project moves the same points into a picture of it.
const from = [31, 85, 224] // --blue
const to = [169, 204, 255] // --sky
const shades = Array.from({ length: 14 }, (_, i) =>
  `rgb(${from.map((c, k) => Math.round(c + ((to[k] - c) * i) / 13)).join(' ')})`)
const coral = '#ff7452'
const shade = (tone) => shades[Math.round(tone * 13)]

// Fold stray points back inside, so none pile up along an edge.
const fold = (v, max) => {
  const a = Math.abs(v - 4) + 4
  return a > max - 4 ? 2 * (max - 4) - a : a
}

const rand = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}

export default function HeroField({ shape }) {
  const ref = useRef(null)
  const field = useRef(null)
  const wanted = useRef(shape)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999 }
    let points = []
    let w = 0
    let h = 0
    let inner = 0
    let gap = 0
    let frame = 0
    let start = 0
    let last = 0
    let pace = 270
    let visible = true

    const home = () => {
      for (const p of points) Object.assign(p, p.home)
    }

    const left = () => (canvas.parentElement.offsetLeft < canvas.parentElement.parentElement.offsetLeft ? (w - inner) / 2 : 0)

    const aim = (name) => {
      const draw = shapes[name]
      if (!draw) {
        home()
        return
      }
      const cols = Math.floor(inner / gap)
      const rows = Math.floor(h / gap)
      const half = (Math.min(cols, rows) * gap) / 2
      const ox = left() + (inner - cols * gap) / 2
      const oy = (h - rows * gap) / 2
      const cells = []
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const px = (c + 0.5) * gap
          const py = (r + 0.5) * gap
          const hit = draw({
            c, r, cols, rows,
            u: (c + 0.5) / cols,
            v: (r + 0.5) / rows,
            x: (px - (cols * gap) / 2) / half,
            y: (py - (rows * gap) / 2) / half,
          })
          if (hit) cells.push({ tx: ox + px, ty: oy + py, ts: gap * 0.37, hue: hit[1] ? coral : shade(hit[0]) })
        }
      }
      // Both lists run left to right, so points take short paths. Spare points share a cell.
      points.forEach((p, i) => Object.assign(p, cells[Math.floor((i * cells.length) / points.length)]))
    }

    const layout = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      inner = canvas.parentElement.parentElement.clientWidth
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gap = Math.max(9, Math.min(14, inner / 43))
      const cols = Math.ceil(w / gap) + 1
      const rows = Math.floor(h / gap)
      const fresh = !points.length
      points = []
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const i = c * rows + r
          const u = c / cols
          const v = r / rows
          const loose = Math.max(0, 1 - u / 0.62) ** 1.3
          if (rand(i + 9) < loose * 0.72) continue
          const wave = (Math.sin(u * 7.5 + v * 3.2) + Math.sin(v * 8 - u * 4.5)) / 4 + 0.5
          const odd = rand(i + 7) > 0.985
          const tx = fold((c + 0.5) * gap + (rand(i) - 0.5) * loose * 150, w + 2 * gap)
          const ty = fold((r + 0.5) * gap + (rand(i + 5) - 0.5) * loose * 150, h)
          const size = gap * (0.09 + 0.35 * wave ** 1.5) * (1 - loose * 0.4)
          const ts = odd ? Math.max(size, 4) : size
          const hue = odd ? coral : shade(wave)
          const scatter = still || !fresh ? 0 : 520
          points.push({
            home: { tx, ty, ts, hue },
            x: tx + (rand(i + 2) - 0.5) * scatter,
            y: ty + (rand(i + 3) - 0.5) * scatter,
            size: ts,
            fill: hue,
            delay: u * 180 + rand(i + 4) * 90,
          })
        }
      }
      aim(wanted.current)
      if (!fresh) start = -1e6
    }

    const draw = (now) => {
      if (!start) start = now
      // Ease by elapsed time, so the speed is the same on 60 Hz and 120 Hz screens.
      const ease = still ? 1 : 1 - Math.exp(-Math.min(now - last, 50) / pace)
      last = now
      let moving = false
      ctx.clearRect(0, 0, w, h)
      for (const p of points) {
        let gx = p.tx
        let gy = p.ty
        const dx = p.tx - pointer.x
        const dy = p.ty - pointer.y
        const d = Math.hypot(dx, dy)
        if (d < 90) {
          const push = (1 - d / 90) * 30
          gx += (dx / (d || 1)) * push
          gy += (dy / (d || 1)) * push
        }
        if (still || now - start > p.delay) {
          p.x += (gx - p.x) * ease
          p.y += (gy - p.y) * ease
          p.size += (p.ts - p.size) * ease
          p.fill = p.hue
        }
        if (Math.abs(gx - p.x) + Math.abs(gy - p.y) + Math.abs(p.ts - p.size) > 0.2) moving = true
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, 6.2832)
        ctx.fillStyle = p.fill
        ctx.fill()
      }
      frame = moving && visible ? requestAnimationFrame(draw) : 0
    }

    const wake = () => {
      if (frame || !visible) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
    const move = (e) => {
      if (still || e.pointerType === 'touch') return
      const box = canvas.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
      if (pointer.y < h + 120) wake()
    }
    field.current = (name) => {
      aim(name)
      pace = 130
      start = performance.now()
      wake()
    }
    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth === w && canvas.clientHeight === h) return
      layout()
      wake()
    })
    resize.observe(canvas)
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake()
    })
    watch.observe(canvas)
    addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [])

  useEffect(() => {
    if (wanted.current === shape) return
    wanted.current = shape
    field.current(shape)
  }, [shape])

  return <div className="field"><canvas ref={ref} aria-hidden="true" /></div>
}
