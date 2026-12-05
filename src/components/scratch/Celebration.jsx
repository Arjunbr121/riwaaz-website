import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const SPARK_COLORS = ['#E9D3A8', '#D9BD8C', '#FFF3D6', '#C9A46A']
const PETAL_COLORS = ['#E7C3BC', '#D9A193', '#F2C98A', '#B8664F', '#F4E1DC']

const rand = (min, max) => min + Math.random() * (max - min)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

function createParticles(count, ox, oy) {
  return Array.from({ length: count }, (_, i) => {
    const petal = i % 3 === 0
    const angle = -Math.PI / 2 + rand(-0.75, 0.75) * Math.PI
    const speed = petal ? rand(2.5, 6) : rand(3, 8.5)
    return {
      petal,
      x: ox + rand(-40, 40),
      y: oy + rand(-50, 50),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: petal ? rand(5, 9) : rand(1.2, 3),
      rotation: rand(0, Math.PI * 2),
      spin: rand(-0.08, 0.08),
      sway: rand(0, Math.PI * 2),
      life: 0,
      ttl: petal ? rand(170, 260) : rand(90, 170),
      color: petal ? pick(PETAL_COLORS) : pick(SPARK_COLORS),
    }
  })
}

/**
 * A short, gentle burst of golden sparks and petals from the card's
 * centre. Draws on a canvas and stops itself once every particle fades.
 */
export default function Celebration({ active, originRef }) {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const origin = originRef?.current?.getBoundingClientRect()
    const ox = origin ? origin.left - rect.left + origin.width / 2 : rect.width / 2
    const oy = origin ? origin.top - rect.top + origin.height * 0.42 : rect.height / 2

    let particles = createParticles(reduce ? 28 : 110, ox, oy)
    let frame = 0
    let last = performance.now()

    const tick = (now) => {
      const t = Math.min((now - last) / 16.67, 3)
      last = now
      ctx.clearRect(0, 0, rect.width, rect.height)

      particles = particles.filter((p) => p.life < p.ttl)
      for (const p of particles) {
        p.life += t
        const drag = Math.pow(0.975, t)
        p.vx *= drag
        p.vy = p.vy * drag + (p.petal ? 0.045 : 0.07) * t
        p.sway += 0.05 * t
        p.x += (p.vx + (p.petal ? Math.sin(p.sway) * 0.6 : 0)) * t
        p.y += p.vy * t
        p.rotation += p.spin * t

        const progress = p.life / p.ttl
        const alpha = progress < 0.1 ? progress / 0.1 : 1 - Math.pow((progress - 0.1) / 0.9, 2)
        ctx.globalAlpha = Math.max(0, alpha)

        if (p.petal) {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        } else {
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha = Math.max(0, alpha) * 0.22
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1

      if (particles.length) frame = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, rect.width, rect.height)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, originRef, reduce])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-20 h-full w-full" aria-hidden="true" />
}
