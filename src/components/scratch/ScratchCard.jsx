import { useCallback, useEffect, useRef, useState } from 'react'
import { paintScratchSurface } from '../../utils/paintScratchSurface'
import { startScratch, stopScratch, updateScratch } from '../../utils/sfx'

const REVEAL_THRESHOLD = 0.5
const CHECK_INTERVAL_MS = 120
const SAMPLE_STRIDE = 10 // check every 10th pixel when measuring progress

/**
 * A real canvas scratch card. Children render underneath; the foil is
 * erased with mouse, pen or touch. Past REVEAL_THRESHOLD the foil fades
 * away and onReveal fires. Enter/Space reveals it for keyboard users.
 * With initiallyRevealed (a returning guest) the foil is never drawn.
 */
export default function ScratchCard({ children, onReveal, className = '', label, forceReveal = false, initiallyRevealed = false }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const ctxRef = useRef(null)
  const widthRef = useRef(0)
  const lastPointRef = useRef(null)
  const isDrawingRef = useRef(false)
  const lastCheckRef = useRef(0)
  const hasScratchedRef = useRef(false)
  const revealedRef = useRef(initiallyRevealed)
  const lastMoveRef = useRef({ x: 0, y: 0, t: 0 }) // for scratch-sound speed

  const [hasScratched, setHasScratched] = useState(initiallyRevealed)
  const [revealed, setRevealed] = useState(initiallyRevealed)
  const [foilGone, setFoilGone] = useState(initiallyRevealed)

  const reveal = useCallback(() => {
    if (revealedRef.current) return
    revealedRef.current = true
    isDrawingRef.current = false
    stopScratch()
    setRevealed(true)
    onReveal?.()
  }, [onReveal])

  useEffect(() => stopScratch, [])

  // Lets a "reveal it for me" button skip the scratching.
  useEffect(() => {
    if (forceReveal) reveal()
  }, [forceReveal, reveal])

  const paint = useCallback(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap || revealedRef.current) return
    const { width, height } = wrap.getBoundingClientRect()
    if (!width || !height) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    paintScratchSurface(ctx, width, height)
    ctxRef.current = ctx
    widthRef.current = width
  }, [])

  // Paint now, repaint once web fonts are ready (if untouched), and on width changes.
  useEffect(() => {
    let active = true
    paint()
    document.fonts?.ready.then(() => {
      if (active && !hasScratchedRef.current) paint()
    })
    const observer = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width
      if (Math.abs(w - widthRef.current) > 1) paint()
    })
    observer.observe(wrapRef.current)
    return () => {
      active = false
      observer.disconnect()
    }
  }, [paint])

  const measureCleared = () => {
    const ctx = ctxRef.current
    const canvas = canvasRef.current
    if (!ctx || !canvas) return 0
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let cleared = 0
    let total = 0
    for (let i = 3; i < data.length; i += 4 * SAMPLE_STRIDE) {
      total++
      if (data[i] < 128) cleared++
    }
    return total ? cleared / total : 0
  }

  const checkProgress = (force = false) => {
    const now = performance.now()
    if (!force && now - lastCheckRef.current < CHECK_INTERVAL_MS) return
    lastCheckRef.current = now
    if (measureCleared() >= REVEAL_THRESHOLD) reveal()
  }

  const pointFrom = (event) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  const scratchTo = (point) => {
    const ctx = ctxRef.current
    if (!ctx) return
    const radius = Math.max(18, widthRef.current * 0.065)
    const from = lastPointRef.current ?? { x: point.x - 0.01, y: point.y }
    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = radius * 2
    ctx.shadowColor = 'rgba(0, 0, 0, 1)'
    ctx.shadowBlur = radius * 0.35
    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(point.x, point.y)
    ctx.stroke()
    ctx.restore()
    lastPointRef.current = point
  }

  const handlePointerDown = (event) => {
    if (revealedRef.current) return
    event.preventDefault()
    event.currentTarget.setPointerCapture?.(event.pointerId)
    isDrawingRef.current = true
    lastPointRef.current = null
    const start = pointFrom(event)
    lastMoveRef.current = { ...start, t: performance.now() }
    startScratch()
    scratchTo(start)
    if (!hasScratchedRef.current) {
      hasScratchedRef.current = true
      setHasScratched(true)
    }
  }

  const handlePointerMove = (event) => {
    if (!isDrawingRef.current || revealedRef.current) return
    const coalesced = event.nativeEvent.getCoalescedEvents?.()
    const events = coalesced && coalesced.length ? coalesced : [event]
    events.forEach((e) => scratchTo(pointFrom(e)))

    // Scratch sound follows pointer speed.
    const p = pointFrom(event)
    const now = performance.now()
    const last = lastMoveRef.current
    const dt = Math.max(now - last.t, 1)
    updateScratch(Math.hypot(p.x - last.x, p.y - last.y) / dt)
    lastMoveRef.current = { ...p, t: now }

    checkProgress()
  }

  const endStroke = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    lastPointRef.current = null
    stopScratch()
    if (!revealedRef.current) checkProgress(true)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      reveal()
    }
  }

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0" aria-hidden={!revealed}>
        {children}
      </div>

      {!foilGone && (
        <canvas
          ref={canvasRef}
          role="button"
          tabIndex={revealed ? -1 : 0}
          aria-label={label}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onLostPointerCapture={endStroke}
          onKeyDown={handleKeyDown}
          onTransitionEnd={() => revealed && setFoilGone(true)}
          className={`cursor-coin absolute inset-0 h-full w-full touch-none select-none transition-[opacity,transform,filter] duration-[1100ms] ease-out ${
            revealed ? 'pointer-events-none scale-[1.04] opacity-0 blur-[2px]' : 'opacity-100'
          }`}
        />
      )}

      {/* light sweep inviting the first scratch */}
      {!hasScratched && !revealed && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/45 to-transparent" />
        </div>
      )}
    </div>
  )
}
