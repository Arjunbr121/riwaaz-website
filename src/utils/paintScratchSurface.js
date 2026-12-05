/**
 * Paints the champagne-gold foil that covers the scratch card.
 * Everything is drawn in CSS pixels; the caller sets the DPR transform.
 */

const MAROON = 'rgba(107, 30, 42, 0.78)'
const FOIL_LINE = 'rgba(122, 88, 44, 0.65)'

function paintFoil(ctx, w, h) {
  const base = ctx.createLinearGradient(0, 0, w, h)
  base.addColorStop(0, '#EBD8B2')
  base.addColorStop(0.32, '#D7B77F')
  base.addColorStop(0.5, '#F0E0BC')
  base.addColorStop(0.68, '#D0AD72')
  base.addColorStop(1, '#E3CA96')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  const light = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, Math.max(w, h) * 0.7)
  light.addColorStop(0, 'rgba(255, 250, 238, 0.55)')
  light.addColorStop(1, 'rgba(255, 250, 238, 0)')
  ctx.fillStyle = light
  ctx.fillRect(0, 0, w, h)
}

function paintGrain(ctx, w, h) {
  const count = Math.round((w * h) / 32)
  for (let i = 0; i < count; i++) {
    const a = Math.random()
    ctx.fillStyle =
      a > 0.5 ? `rgba(255, 255, 255, ${(a - 0.5) * 0.28})` : `rgba(110, 76, 36, ${a * 0.14})`
    ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1)
  }
}

/** Faint concentric engraving, like the guilloché on fine stationery. */
function paintGuilloche(ctx, w, h) {
  ctx.save()
  ctx.strokeStyle = 'rgba(140, 104, 58, 0.09)'
  ctx.lineWidth = 0.6
  const max = Math.hypot(w, h) / 2
  for (let r = 14; r < max; r += 8) {
    ctx.beginPath()
    ctx.arc(w / 2, h * 0.42, r, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()
}

function paintBorders(ctx, w, h) {
  ctx.save()
  ctx.strokeStyle = FOIL_LINE
  ctx.lineWidth = 1.2
  ctx.strokeRect(14, 14, w - 28, h - 28)
  ctx.lineWidth = 0.6
  ctx.strokeRect(20, 20, w - 40, h - 40)
  ctx.restore()
}

/** A small paisley-like flourish tucked into each corner. */
function paintCorner(ctx, x, y, rotation) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.strokeStyle = FOIL_LINE
  ctx.fillStyle = 'rgba(107, 30, 42, 0.55)'
  ctx.lineWidth = 1

  ctx.beginPath()
  ctx.moveTo(0, 26)
  ctx.quadraticCurveTo(0, 0, 26, 0)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(6, 22)
  ctx.bezierCurveTo(8, 10, 16, 6, 22, 8)
  ctx.bezierCurveTo(16, 12, 12, 16, 6, 22)
  ctx.fillStyle = 'rgba(184, 102, 79, 0.35)'
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = 'rgba(107, 30, 42, 0.55)'
  ;[
    [30, 0, 1.6],
    [36, 0, 1.1],
    [0, 30, 1.6],
    [0, 36, 1.1],
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.restore()
}

function paintLotus(ctx, cx, cy, size) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.lineWidth = 1.1
  ctx.strokeStyle = MAROON

  const petals = [
    { angle: -64, scale: 0.72, fill: 'rgba(231, 195, 188, 0.55)' },
    { angle: 64, scale: 0.72, fill: 'rgba(231, 195, 188, 0.55)' },
    { angle: -32, scale: 0.88, fill: 'rgba(244, 225, 220, 0.7)' },
    { angle: 32, scale: 0.88, fill: 'rgba(244, 225, 220, 0.7)' },
    { angle: 0, scale: 1, fill: 'rgba(231, 195, 188, 0.75)' },
  ]
  petals.forEach(({ angle, scale, fill }) => {
    ctx.save()
    ctx.rotate((angle * Math.PI) / 180)
    ctx.beginPath()
    const len = size * scale
    ctx.moveTo(0, 0)
    ctx.bezierCurveTo(len * 0.42, -len * 0.35, len * 0.3, -len * 0.85, 0, -len)
    ctx.bezierCurveTo(-len * 0.3, -len * 0.85, -len * 0.42, -len * 0.35, 0, 0)
    ctx.fillStyle = fill
    ctx.fill()
    ctx.stroke()
    ctx.restore()
  })

  ctx.strokeStyle = FOIL_LINE
  ctx.beginPath()
  ctx.moveTo(-size * 1.1, size * 0.18)
  ctx.quadraticCurveTo(0, size * 0.42, size * 1.1, size * 0.18)
  ctx.stroke()
  ctx.restore()
}

function paintText(ctx, w, h) {
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const small = Math.max(10, Math.round(w * 0.028))
  ctx.font = `500 ${small}px Jost, system-ui, sans-serif`
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${Math.round(small * 0.35)}px`
  ctx.fillStyle = 'rgba(107, 30, 42, 0.7)'
  ctx.fillText('SOMETHING SPECIAL AWAITS', w / 2, h * 0.585)

  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
  const big = Math.max(24, Math.round(w * 0.085))
  ctx.font = `italic 500 ${big}px "Cormorant Garamond", Georgia, serif`
  ctx.fillStyle = MAROON
  ctx.fillText('Scratch to reveal', w / 2, h * 0.675)

  // A soft hand-drawn swash under the words
  ctx.strokeStyle = FOIL_LINE
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(w * 0.34, h * 0.745)
  ctx.bezierCurveTo(w * 0.44, h * 0.725, w * 0.56, h * 0.765, w * 0.66, h * 0.745)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(w / 2, h * 0.745, 2, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(107, 30, 42, 0.6)'
  ctx.fill()
  ctx.restore()
}

export function paintScratchSurface(ctx, w, h) {
  ctx.save()
  ctx.globalCompositeOperation = 'source-over'
  ctx.shadowBlur = 0
  paintFoil(ctx, w, h)
  paintGuilloche(ctx, w, h)
  paintGrain(ctx, w, h)
  paintBorders(ctx, w, h)
  paintCorner(ctx, 26, 26, 0)
  paintCorner(ctx, w - 26, 26, Math.PI / 2)
  paintCorner(ctx, w - 26, h - 26, Math.PI)
  paintCorner(ctx, 26, h - 26, -Math.PI / 2)
  paintLotus(ctx, w / 2, h * 0.47, Math.min(w, h) * 0.12)
  paintText(ctx, w, h)
  ctx.restore()
}
