import { useEffect, useRef, useState } from 'react'
import { elements, type ElementId } from '../data/elements'

/** The canvas is drawn in these units and scaled to its size on the page. */
const W = 1200
const H = 520
const REST = { x: W / 2, y: H - 172 }
const MAX_PULL = 130

interface Dragon {
  img: HTMLImageElement
  x: number
  y: number
  size: number
  phase: number
  /** Moves it up or down on narrow screens. */
  lift: number
  hurt: { id: ElementId; left: number } | null
}
interface Orb { x: number; y: number; vx: number; vy: number; id: ElementId }
interface Spark { x: number; y: number; vx: number; vy: number; left: number; color: string; size: number }
interface Bolt { from: Dragon; to: Dragon; left: number }

const glow = Object.fromEntries(elements.map((e) => [e.id, e.glow])) as Record<ElementId, string>
const said: Record<ElementId, string> = {
  fire: 'Hit! It keeps burning.',
  ice: 'Hit! Frozen for a moment.',
  electricity: 'Hit! Lightning jumps to the others.',
  earth: 'Hit! The armor breaks.',
}

function picture(src: string) {
  const img = new Image()
  img.src = src
  return img
}

/** A small toy that shows how the slingshot feels. It is part of the website, not footage of the game. */
export function SlingshotRange({ element }: { element: ElementId }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const chosen = useRef(element)
  chosen.current = element
  const controls = useRef({ grab: (_x: number, _y: number) => {}, drag: (_x: number, _y: number) => {}, release: () => {}, nudge: (_x: number, _y: number) => {} })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const sling = picture('/images/elements/slingshot.webp')
    const icons = Object.fromEntries(elements.map((e) => [e.id, picture(`/images/elements/${e.id}.webp`)])) as Record<ElementId, HTMLImageElement>
    const dragon = (src: string, x: number, y: number, size: number, phase: number): Dragon => ({ img: picture(src), x, y, size, phase, lift: x === 620 ? -50 : 40, hurt: null })
    const dragons = [
      dragon('/images/hero/dragon-green.webp', 230, 150, 230, 0),
      dragon('/images/enemies/dragon-purple.webp', 620, 120, 210, 2),
      dragon('/images/hero/dragon-fire.webp', 970, 165, 270, 4),
    ]
    let orbs: Orb[] = []
    let sparks: Spark[] = []
    let bolts: Bolt[] = []
    let pull = { x: 0, y: 0 }
    let held = false
    let back = 0
    let raf = 0
    let last = 0
    let time = 0
    // On narrow screens the dragons are smaller and closer together, so that all of them can be reached.
    let fit = { spread: 1, size: 1, drop: 0 }

    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      el.width = el.clientWidth * ratio
      el.height = el.clientHeight * ratio
      const visible = el.width / Math.max(el.width / W, el.height / H)
      fit = visible > 1000 ? { spread: 1, size: 1, drop: 0 } : { spread: Math.max(0.4, (visible - 170) / 760), size: Math.max(0.62, visible / 1000), drop: 82 }
      draw()
    }
    const size = (d: Dragon) => d.size * fit.size
    const at = (d: Dragon) => ({ x: W / 2 + (d.x - W / 2) * fit.spread + Math.sin(d.phase) * 46 * fit.size, y: d.y + fit.drop + (fit.drop && d.lift) + Math.sin(d.phase * 1.7) * 18 })
    const speed = () => ({ vx: -pull.x * 8.6, vy: -pull.y * 8.6 })
    const burst = (x: number, y: number, color: string, count: number, force: number) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2
        const f = force * (0.3 + Math.random() * 0.7)
        sparks.push({ x, y, vx: Math.cos(a) * f, vy: Math.sin(a) * f - 60, left: 0.5 + Math.random() * 0.6, color, size: 3 + Math.random() * 7 })
      }
    }
    const hurt = (d: Dragon, id: ElementId) => {
      d.hurt = { id, left: id === 'ice' ? 2.6 : 1.8 }
      const p = at(d)
      burst(p.x, p.y, id === 'earth' ? '#a58a5e' : glow[id], id === 'earth' ? 22 : 16, 260)
    }

    controls.current = {
      grab: () => { held = true; back = 0 },
      drag: (x, y) => {
        if (!held) return
        const length = Math.hypot(x, y)
        const k = length > MAX_PULL ? MAX_PULL / length : 1
        pull = { x: x * k, y: Math.max(0, y * k) }
        if (!raf) draw()
      },
      release: () => {
        if (!held) return
        held = false
        if (Math.hypot(pull.x, pull.y) > 22) {
          orbs.push({ x: REST.x + pull.x, y: REST.y + pull.y, ...speed(), id: chosen.current })
          setMessage('')
        }
        back = 0.25
      },
      nudge: (x, y) => {
        held = true
        controls.current.drag(pull.x + x, Math.max(40, pull.y + y))
      },
    }

    function step(dt: number) {
      time += dt
      for (const d of dragons) {
        if (d.hurt?.id !== 'ice') d.phase += dt * (calm ? 0 : 0.7)
        if (d.hurt) {
          if (d.hurt.id === 'fire' && Math.random() < dt * 24) {
            const p = at(d)
            sparks.push({ x: p.x + (Math.random() - 0.5) * d.size * 0.5, y: p.y + 10, vx: 0, vy: -90, left: 0.7, color: glow.fire, size: 9 })
          }
          d.hurt.left -= dt
          if (d.hurt.left <= 0) d.hurt = null
        }
      }
      for (const o of orbs) {
        o.vy += 420 * dt
        o.x += o.vx * dt
        o.y += o.vy * dt
        sparks.push({ x: o.x, y: o.y, vx: 0, vy: 20, left: 0.35, color: glow[o.id], size: 11 })
        const hit = dragons.find((d) => {
          const p = at(d)
          return Math.abs(p.x - o.x) < size(d) * 0.36 && Math.abs(p.y - o.y) < size(d) * 0.27
        })
        if (hit) {
          hurt(hit, o.id)
          if (o.id === 'electricity')
            for (const other of dragons)
              if (other !== hit) {
                bolts.push({ from: hit, to: other, left: 0.6 })
                hurt(other, o.id)
              }
          setMessage(said[o.id])
          o.y = 9999
        }
      }
      orbs = orbs.filter((o) => o.y < H + 60 && o.x > -60 && o.x < W + 60)
      for (const s of sparks) {
        s.left -= dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.vy += 260 * dt
      }
      sparks = sparks.filter((s) => s.left > 0)
      for (const b of bolts) b.left -= dt
      bolts = bolts.filter((b) => b.left > 0)
      if (!held && back > 0) {
        back -= dt
        pull = { x: pull.x * 0.6, y: pull.y * 0.6 }
        if (back <= 0) pull = { x: 0, y: 0 }
      }
    }

    function draw() {
      if (!el || !ctx) return
      // Narrow screens show the middle of the scene, a little larger.
      const scale = Math.max(el.width / W, el.height / H)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.setTransform(scale, 0, 0, scale, (el.width - W * scale) / 2, el.height - H * scale)

      for (const d of dragons) {
        const p = at(d)
        if (!d.img.complete || !d.img.naturalWidth) continue
        const h = (size(d) * d.img.naturalHeight) / d.img.naturalWidth
        ctx.save()
        ctx.translate(p.x, p.y)
        if (d.hurt?.id === 'ice') ctx.filter = 'saturate(.5) hue-rotate(40deg) brightness(1.35)'
        else if (d.hurt?.id === 'fire') ctx.filter = 'sepia(.5) saturate(2.2)'
        else if (d.hurt?.id === 'earth') ctx.rotate(Math.sin(time * 38) * 0.05 * d.hurt.left)
        else if (d.hurt?.id === 'electricity') ctx.filter = Math.sin(time * 40) > 0 ? 'brightness(1.4)' : 'none'
        ctx.drawImage(d.img, -size(d) / 2, -h / 2, size(d), h)
        ctx.restore()
        if (d.hurt?.id === 'ice') {
          ctx.fillStyle = 'rgba(160,232,255,.38)'
          ctx.strokeStyle = 'rgba(255,255,255,.9)'
          ctx.lineWidth = 3
          ctx.beginPath()
          for (const [i, [x, y]] of [[-0.5, 0.1], [-0.34, -0.36], [0.05, -0.46], [0.42, -0.28], [0.5, 0.14], [0.2, 0.42], [-0.28, 0.4]].entries())
            ctx[i ? 'lineTo' : 'moveTo'](p.x + x * size(d), p.y + y * size(d) * 0.8)
          ctx.closePath()
          ctx.fill()
          ctx.stroke()
        }
      }

      for (const b of bolts) {
        const a = at(b.from)
        const z = at(b.to)
        ctx.strokeStyle = glow.electricity
        ctx.shadowColor = glow.electricity
        ctx.shadowBlur = 18
        ctx.lineWidth = 5
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        for (let i = 1; i < 9; i++) ctx.lineTo(a.x + ((z.x - a.x) * i) / 9, a.y + ((z.y - a.y) * i) / 9 + (i % 2 ? 1 : -1) * (8 + 26 * Math.abs(Math.sin(i * 5.1 + Math.floor(time * 14) * 7))))
        ctx.lineTo(z.x, z.y)
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      for (const s of sparks) {
        ctx.globalAlpha = Math.min(1, s.left * 2)
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * Math.min(1, s.left + 0.3), 0, 7)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      const pouch = { x: REST.x + pull.x, y: REST.y + pull.y }
      if (held && Math.hypot(pull.x, pull.y) > 22) {
        const v = speed()
        ctx.fillStyle = 'rgba(255,255,255,.92)'
        for (let i = 1; i < 11; i++) {
          const t = i * 0.055
          ctx.beginPath()
          ctx.arc(pouch.x + v.vx * t, pouch.y + v.vy * t + 210 * t * t, 6.5 - i * 0.42, 0, 7)
          ctx.fill()
        }
      }
      const orb = (x: number, y: number, r: number, id: ElementId) => {
        ctx.shadowColor = glow[id]
        ctx.shadowBlur = 26
        if (icons[id].complete && icons[id].naturalWidth) ctx.drawImage(icons[id], x - r, y - r, r * 2, r * 2)
        ctx.shadowBlur = 0
      }
      const band = (x: number, y: number) => {
        ctx.strokeStyle = '#b3202a'
        ctx.lineWidth = 11
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(pouch.x, pouch.y)
        ctx.stroke()
      }
      band(REST.x + 66, REST.y + 16)
      if (sling.complete && sling.naturalWidth) ctx.drawImage(sling, REST.x - 98, REST.y - 32, 178, 249)
      if (orbs.length === 0 || held) orb(pouch.x, pouch.y, 27, chosen.current)
      band(REST.x - 72, REST.y - 2)
      for (const o of orbs) orb(o.x, o.y, 25, o.id)
    }

    const loop = (now: number) => {
      step(Math.min(0.033, (now - last) / 1000 || 0))
      last = now
      draw()
      raf = requestAnimationFrame(loop)
    }
    // It only runs while it can be seen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      raf = 0
      if (entry.isIntersecting) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    })
    const sized = new ResizeObserver(resize)
    sized.observe(el)
    seen.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      seen.disconnect()
      sized.disconnect()
    }
  }, [])

  const grip = useRef({ x: 0, y: 0, scale: 1 })
  const onDown = (e: React.PointerEvent) => {
    const el = canvas.current!
    e.currentTarget.setPointerCapture(e.pointerId)
    grip.current = { x: e.clientX, y: e.clientY, scale: Math.max(el.clientWidth / W, el.clientHeight / H) }
    controls.current.grab(0, 0)
  }
  const onMove = (e: React.PointerEvent) => controls.current.drag((e.clientX - grip.current.x) / grip.current.scale, (e.clientY - grip.current.y) / grip.current.scale)
  const onKey = (e: React.KeyboardEvent) => {
    const moves: Record<string, [number, number]> = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }
    if (moves[e.key]) {
      e.preventDefault()
      controls.current.nudge(...moves[e.key])
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      controls.current.release()
    }
  }

  return (
    <div className="range">
      <div className="range-view" aria-hidden="true">
        <img className="range-cloud-a" src="/images/hero/cloud-1.webp" alt="" loading="lazy" />
        <img className="range-cloud-b" src="/images/hero/cloud-4.webp" alt="" loading="lazy" />
        <img className="range-isle" src="/images/hero/island-sm.webp" alt="" loading="lazy" />
        <svg viewBox="0 0 1200 170" preserveAspectRatio="none">
          <path fill="#a5d58d" d="M0 70C160 10 300 20 430 62S720 100 860 48s250-40 340 4v118H0z" />
          <path fill="#7fc268" d="M0 116c180-54 330-40 520-10s400 24 680-30v94H0z" />
        </svg>
      </div>
      <canvas ref={canvas} aria-hidden="true" />
      <button
        type="button"
        className="range-grip"
        aria-label="Slingshot. Aim with the arrow keys and shoot with the space bar."
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => controls.current.release()}
        onPointerCancel={() => controls.current.release()}
        onKeyDown={onKey}
      />
      <p className="range-hint" role="status">
        {message || 'Pull back, aim and let go.'}
      </p>
    </div>
  )
}
