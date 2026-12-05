import { useId } from 'react'
import { motion } from 'framer-motion'

/** Turns React's useId (":r1:") into something safe for url(#id). */
const useSvgId = (prefix) => `${prefix}-${useId().replace(/:/g, '')}`

export function Lotus({ className = 'h-8 w-12', tone = 'maroon' }) {
  const stroke = tone === 'gold' ? '#B8935A' : '#6B1E2A'
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true" fill="none">
      <g stroke={stroke} strokeWidth="1" strokeLinejoin="round">
        <path d="M32 32c-9-3-15-11-16-21 9 2 14 9 16 21z" fill="#F4E1DC" />
        <path d="M32 32c9-3 15-11 16-21-9 2-14 9-16 21z" fill="#F4E1DC" />
        <path d="M32 32c-5-6-6-18 0-28 6 10 5 22 0 28z" fill="#E7C3BC" />
        <path d="M32 32c-12 0-20-5-24-12 8-1 18 3 24 12z" fill="#FBF6EE" />
        <path d="M32 32c12 0 20-5 24-12-8-1-18 3-24 12z" fill="#FBF6EE" />
        <path d="M14 36c12 3 24 3 36 0" stroke="#B8935A" />
      </g>
    </svg>
  )
}

export function Divider({ className = '', width = 'w-40' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px ${width} bg-gradient-to-r from-transparent via-gold/70 to-gold/70`} />
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="#B8935A" opacity="0.85" />
        <circle cx="12" cy="12" r="2" fill="#FBF6EE" />
      </svg>
      <span className={`h-px ${width} bg-gradient-to-l from-transparent via-gold/70 to-gold/70`} />
    </div>
  )
}

export function CornerFlourish({ className = '' }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true" fill="none">
      <g stroke="#B8935A" strokeWidth="1">
        <path d="M2 40Q2 2 40 2" />
        <path d="M8 40Q8 8 40 8" opacity="0.5" />
        <path d="M10 30c2-10 8-17 18-20-4 8-10 15-18 20z" fill="#F4E1DC" stroke="#B8664F" />
        <circle cx="46" cy="2" r="1.8" fill="#6B1E2A" stroke="none" />
        <circle cx="2" cy="46" r="1.8" fill="#6B1E2A" stroke="none" />
        <circle cx="52" cy="2" r="1.1" fill="#B8935A" stroke="none" />
        <circle cx="2" cy="52" r="1.1" fill="#B8935A" stroke="none" />
      </g>
    </svg>
  )
}

/** Four corners, absolutely positioned inside a `relative` parent. */
export function Corners({ inset = 'inset-3', size = 'h-10 w-10 sm:h-12 sm:w-12' }) {
  return (
    <div className={`pointer-events-none absolute ${inset}`} aria-hidden="true">
      <CornerFlourish className={`absolute left-0 top-0 ${size}`} />
      <CornerFlourish className={`absolute right-0 top-0 rotate-90 ${size}`} />
      <CornerFlourish className={`absolute bottom-0 right-0 rotate-180 ${size}`} />
      <CornerFlourish className={`absolute bottom-0 left-0 -rotate-90 ${size}`} />
    </div>
  )
}

/**
 * Mandala drawn with stroke animation. `draw` toggles the line-drawing
 * animation used by the intro; otherwise it renders statically.
 */
export function Mandala({ className = '', draw = false, duration = 1.6 }) {
  const petal = 'M0,-22 C9,-32 9,-52 0,-64 C-9,-52 -9,-32 0,-22Z'
  const small = 'M0,-66 C5,-71 5,-79 0,-84 C-5,-79 -5,-71 0,-66Z'
  const drawProps = (i = 0) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration, delay: i * 0.03, ease: [0.65, 0, 0.35, 1] },
        }
      : {}

  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" fill="none">
      <g stroke="#B8935A" strokeWidth="0.7">
        <motion.circle r="90" {...drawProps(0)} />
        <motion.circle r="86" strokeDasharray="1 3" {...drawProps(1)} />
        <motion.circle r="20" {...drawProps(2)} />
        <motion.circle r="12" stroke="#B8664F" {...drawProps(3)} />
        {Array.from({ length: 12 }, (_, i) => (
          <motion.path key={`p${i}`} d={petal} transform={`rotate(${i * 30})`} {...drawProps(i)} />
        ))}
        {Array.from({ length: 24 }, (_, i) => (
          <motion.path
            key={`s${i}`}
            d={small}
            stroke="#B8664F"
            transform={`rotate(${i * 15 + 7.5})`}
            {...drawProps(i / 2)}
          />
        ))}
      </g>
      <circle r="4" fill="#6B1E2A" opacity="0.7" />
    </svg>
  )
}

/** Hanging marigold garland (toran) that spans its container. */
export function Toran({ className = '', flip = false }) {
  const id = useSvgId('toran')
  return (
    <svg
      className={`${className} ${flip ? 'rotate-180' : ''}`}
      width="100%"
      height="56"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="72" height="56" patternUnits="userSpaceOnUse">
          <path d="M0 4 Q36 26 72 4" fill="none" stroke="#B8935A" strokeWidth="1" />
          <path d="M0 9 Q36 31 72 9" fill="none" stroke="#B8935A" strokeWidth="0.5" opacity="0.6" />
          <path d="M8 9c3-6 9-7 13-5-3 4-8 6-13 5z" fill="#8C9A5B" opacity="0.55" />
          <path d="M64 9c-3-6-9-7-13-5 3 4 8 6 13 5z" fill="#8C9A5B" opacity="0.55" />
          <line x1="36" y1="20" x2="36" y2="32" stroke="#B8935A" strokeWidth="0.8" />
          <circle cx="36" cy="38" r="6.5" fill="#D98E5A" opacity="0.85" />
          <circle cx="36" cy="38" r="4" fill="#E8AE6A" />
          <circle cx="36" cy="38" r="1.6" fill="#B8664F" />
          <circle cx="36" cy="48" r="2.2" fill="#E7C3BC" />
        </pattern>
      </defs>
      <rect width="100%" height="56" fill={`url(#${id})`} />
    </svg>
  )
}

export function Petal({ className = '', color = '#E7C3BC', style }) {
  return (
    <svg viewBox="0 0 20 28" className={className} style={style} aria-hidden="true">
      <path d="M10 1C17 7 18 18 10 27 2 18 3 7 10 1z" fill={color} />
      <path d="M10 4v20" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.6" />
    </svg>
  )
}
