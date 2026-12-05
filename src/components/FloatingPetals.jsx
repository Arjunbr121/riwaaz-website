import { Petal } from './ornaments/Ornaments'

// Fixed layout (no randomness) so the composition is the same on every visit.
const PETALS = [
  { left: '6%', size: 14, duration: 19, delay: -2, color: '#E7C3BC' },
  { left: '18%', size: 10, duration: 24, delay: -11, color: '#E3C99A' },
  { left: '31%', size: 12, duration: 21, delay: -6, color: '#D9A193' },
  { left: '47%', size: 9, duration: 27, delay: -16, color: '#E7C3BC' },
  { left: '62%', size: 13, duration: 22, delay: -3, color: '#E3C99A' },
  { left: '74%', size: 11, duration: 25, delay: -9, color: '#D9A193' },
  { left: '86%', size: 15, duration: 20, delay: -14, color: '#E7C3BC' },
  { left: '94%', size: 9, duration: 28, delay: -20, color: '#E3C99A' },
]

export default function FloatingPetals({ count = PETALS.length, fixed = false, palette, className = '' }) {
  return (
    <div
      className={`pointer-events-none inset-0 overflow-hidden ${fixed ? 'fixed z-30' : 'absolute'} ${className}`}
      aria-hidden="true"
    >
      {PETALS.slice(0, count).map((p, i) => (
        <Petal
          key={i}
          color={palette ? palette[i % palette.length] : p.color}
          className="absolute top-0 animate-petal-drift opacity-70 will-change-transform"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.4,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
