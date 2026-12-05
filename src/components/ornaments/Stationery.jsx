import { useId } from 'react'

const LILAC = '#D8C9F0'
const MAUVE = '#9B85B5'
const GOLD = '#C6A56B'
const PLUM = '#4A3B59'

function Blossom({ x, y, r, rotate = 0, fill = LILAC }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cy={-r * 0.56}
          rx={r * 0.44}
          ry={r * 0.64}
          fill={fill}
          stroke={MAUVE}
          strokeWidth="0.6"
          strokeOpacity="0.55"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={r * 0.26} fill={GOLD} />
      <circle r={r * 0.09} fill={PLUM} opacity="0.6" />
    </g>
  )
}

function Leaf({ x, y, size = 1, rotate = 0, filled = true }) {
  return (
    <path
      d="M0 0 C 6 -8, 18 -8, 26 0 C 18 8, 6 8, 0 0 Z M0 0 L 24 0"
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}
      fill={filled ? MAUVE : 'none'}
      fillOpacity={filled ? 0.28 : 0}
      stroke={filled ? MAUVE : GOLD}
      strokeOpacity={filled ? 0.5 : 0.9}
      strokeWidth="0.9"
    />
  )
}

/** A botanical spray for the screen corners: stem, leaves, lilac blossoms and buds. */
export function BotanicalCorner({ className = '', style }) {
  return (
    <svg viewBox="0 0 220 220" className={className} style={style} aria-hidden="true" fill="none">
      <path d="M4 216 C 40 170, 70 120, 150 70 S 200 20, 214 8" stroke={GOLD} strokeWidth="1.1" />
      <path d="M40 168 C 30 130, 40 100, 70 80" stroke={GOLD} strokeWidth="0.8" opacity="0.8" />
      <path d="M96 112 C 120 120, 150 118, 176 100" stroke={GOLD} strokeWidth="0.8" opacity="0.8" />

      <Leaf x={22} y={190} size={1.1} rotate={-60} />
      <Leaf x={46} y={160} size={1} rotate={-20} filled={false} />
      <Leaf x={58} y={142} size={1.2} rotate={-95} />
      <Leaf x={90} y={118} size={1} rotate={-10} />
      <Leaf x={120} y={90} size={1.1} rotate={-80} filled={false} />
      <Leaf x={150} y={70} size={0.9} rotate={-25} />
      <Leaf x={176} y={42} size={0.8} rotate={-70} />
      <Leaf x={140} y={112} size={0.9} rotate={20} filled={false} />

      <Blossom x={70} y={80} r={15} rotate={10} />
      <Blossom x={176} y={100} r={12} rotate={30} fill="#E6E0F5" />
      <Blossom x={112} y={102} r={9} rotate={-12} />
      <Blossom x={198} y={18} r={8} rotate={20} fill="#E6E0F5" />
      <Blossom x={36} y={164} r={10} rotate={40} fill="#E6E0F5" />

      {[
        [150, 54],
        [96, 64],
        [24, 140],
        [188, 70],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3.2" fill={LILAC} stroke={MAUVE} strokeOpacity="0.5" strokeWidth="0.6" />
          <circle cx={x + 7} cy={y - 5} r="1.6" fill={GOLD} />
        </g>
      ))}
    </svg>
  )
}

/** A small floral sprig used on the envelope's lower corners. */
export function Sprig({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 80 40"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
      fill="none"
    >
      <path d="M2 36 C 20 30, 40 24, 70 8" stroke={GOLD} strokeWidth="0.9" />
      <Leaf x={14} y={32} size={0.55} rotate={-40} filled={false} />
      <Leaf x={30} y={26} size={0.6} rotate={-5} />
      <Leaf x={44} y={20} size={0.55} rotate={-60} filled={false} />
      <Blossom x={60} y={13} r={6.5} rotate={15} />
      <circle cx="72" cy="6" r="2" fill={LILAC} stroke={MAUVE} strokeOpacity="0.5" strokeWidth="0.5" />
    </svg>
  )
}

/** Champagne-gold wax seal with an irregular poured edge and an embossed monogram. */
export function WaxSeal({ letters, className = '' }) {
  const id = `seal-${useId().replace(/:/g, '')}`
  // Wobbly circle for the poured-wax edge.
  const edge = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2
    const r = 47 + Math.sin(i * 1.7) * 1.6 + Math.cos(i * 2.9) * 1.2
    return `${i ? 'L' : 'M'} ${50 + r * Math.cos(a)} ${50 + r * Math.sin(a)}`
  }).join(' ')

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={`Wax seal, ${letters.join(' and ')}`}>
      <defs>
        <radialGradient id={`${id}-wax`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#F0DDB4" />
          <stop offset="40%" stopColor="#C6A56B" />
          <stop offset="85%" stopColor="#9A7B45" />
          <stop offset="100%" stopColor="#7E6234" />
        </radialGradient>
        <radialGradient id={`${id}-inner`} cx="60%" cy="65%" r="70%">
          <stop offset="0%" stopColor="#B8955A" />
          <stop offset="100%" stopColor="#D9BF8C" />
        </radialGradient>
      </defs>
      <path d={`${edge} Z`} fill={`url(#${id}-wax)`} />
      <circle cx="50" cy="50" r="34" fill={`url(#${id}-inner)`} stroke="#8C6F3E" strokeWidth="1.2" strokeOpacity="0.6" />
      <circle cx="50" cy="50" r="29.5" fill="none" stroke="#F3E3BF" strokeWidth="0.8" strokeDasharray="1 2.4" opacity="0.8" />
      {/* tiny leaves on the rim */}
      {[200, 340].map((deg) => (
        <ellipse
          key={deg}
          cx={50 + 31.5 * Math.cos((deg * Math.PI) / 180)}
          cy={50 + 31.5 * Math.sin((deg * Math.PI) / 180) + 22}
          rx="4"
          ry="1.6"
          fill="#8C6F3E"
          opacity="0.5"
          transform={`rotate(${deg > 270 ? -25 : 25} ${50 + 31.5 * Math.cos((deg * Math.PI) / 180)} ${50 + 31.5 * Math.sin((deg * Math.PI) / 180) + 22})`}
        />
      ))}
      {/* embossed monogram: a light highlight under a darker letter */}
      {[
        { t: letters[0], x: 41, y: 59 },
        { t: letters[1], x: 59, y: 65 },
      ].map(({ t, x, y }) => (
        <g key={t + x} fontFamily='"Cormorant Garamond", Georgia, serif' fontStyle="italic" fontWeight="600" fontSize="34" textAnchor="middle">
          <text x={x + 0.8} y={y + 0.9} fill="#F6E7C4" opacity="0.8">
            {t}
          </text>
          <text x={x} y={y} fill="#6E5428">
            {t}
          </text>
        </g>
      ))}
    </svg>
  )
}
