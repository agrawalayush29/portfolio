import { useEffect, useRef } from 'react'

// Data points that start scattered and settle into an ordered grid.
// Points near the left edge stay loose, so the still frame tells the same story.
const from = [31, 85, 224] // --blue
const to = [169, 204, 255] // --sky
const shades = Array.from({ length: 14 }, (_, i) =>
  `rgb(${from.map((c, k) => Math.round(c + ((to[k] - c) * i) / 13)).join(' ')})`)
const coral = '#ff7452'

// Fold stray points back inside, so none pile up along an edge.
const fold = (v, max) => {
  const a = Math.abs(v - 8) + 8
  return a > max - 8 ? 2 * (max - 8) - a : a
}

const rand = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}

export default function HeroField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999 }
    let points = []
    let w = 0
    let h = 0
    let frame = 0
    let start = 0
    let last = 0
    let visible = true

    const layout = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const gap = w < 640 ? 19 : 25
      const cols = Math.ceil(w / gap) + 1
      const rows = Math.ceil(h / gap) + 1
      points = []
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const i = c * rows + r
          const u = c / cols
          const v = r / rows
          const loose = Math.max(0, 1 - u / 0.62) ** 1.3
          if ((r + 1) * gap > h || rand(i + 9) < loose * 0.72) continue
          const wave = Math.sin(u * 7.5 + v * 3.2) * 0.5 + Math.sin(v * 8 - u * 4.5) * 0.5
          const tx = fold((c + 0.5) * gap + (rand(i) - 0.5) * loose * 150, w + 2 * gap)
          const ty = fold((r + 0.5) * gap + (rand(i + 5) - 0.5) * loose * 150, h)
          points.push({
            tx,
            ty,
            x: still ? tx : tx + (rand(i + 2) - 0.5) * 520,
            y: still ? ty : ty + (rand(i + 3) - 0.5) * 520,
            size: gap * (0.07 + 0.3 * ((wave + 1) / 2) ** 1.6) * (1 - loose * 0.45),
            fill: rand(i + 7) > 0.982 ? coral : shades[Math.round(((wave + 1) / 2) * 13)],
            delay: u * 500 + rand(i + 4) * 500,
          })
        }
      }
    }

    const draw = (now) => {
      if (!start) start = now
      // Ease by elapsed time, so the speed is the same on 60 Hz and 120 Hz screens.
      const ease = 1 - Math.exp(-Math.min(now - last, 50) / 270)
      last = now
      let moving = false
      ctx.clearRect(0, 0, w, h)
      for (const p of points) {
        let gx = p.tx
        let gy = p.ty
        const dx = p.tx - pointer.x
        const dy = p.ty - pointer.y
        const d = Math.hypot(dx, dy)
        if (d < 110) {
          const push = (1 - d / 110) * 46
          gx += (dx / (d || 1)) * push
          gy += (dy / (d || 1)) * push
        }
        if (still) {
          p.x = p.tx
          p.y = p.ty
        } else if (now - start > p.delay) {
          p.x += (gx - p.x) * ease
          p.y += (gy - p.y) * ease
        }
        if (Math.abs(gx - p.x) + Math.abs(gy - p.y) > 0.2) moving = true
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.fill === coral ? Math.max(p.size, 4.5) : p.size, 0, 6.2832)
        ctx.fillStyle = p.fill
        ctx.fill()
      }
      frame = moving && visible && !still ? requestAnimationFrame(draw) : 0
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

  return <canvas ref={ref} className="field" aria-hidden="true" />
}
