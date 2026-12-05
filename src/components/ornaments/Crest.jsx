import { useId } from 'react'

const C = 50 // centre of the 100×100 viewBox
const R = 44 // ring radius

const polar = (deg, r = R) => {
  const rad = (deg * Math.PI) / 180
  return [C + r * Math.cos(rad), C + r * Math.sin(rad)]
}

// Blossoms along the lower ring: a larger one at the base, smaller ones climbing each side.
const BLOSSOMS = [
  { deg: 90, size: 7.2, color: '#E7C3BC', turn: 0 },
  { deg: 118, size: 5.4, color: '#D9A193', turn: 18 },
  { deg: 62, size: 5.4, color: '#D9A193', turn: -18 },
  { deg: 143, size: 4.2, color: '#E7C3BC', turn: 30 },
  { deg: 37, size: 4.2, color: '#E7C3BC', turn: -30 },
  { deg: 164, size: 2.6, color: '#B8664F', turn: 0 },
  { deg: 16, size: 2.6, color: '#B8664F', turn: 0 },
].map((b) => ({ ...b, pos: polar(b.deg) }))

// Tiny leaves tucked between the blossoms, tilted along the ring.
const LEAVES = [104, 131, 154, 76, 49, 26].map((deg, i) => ({
  pos: polar(deg, R + (i % 2 === 0 ? 3 : -3)),
  tilt: deg + 90 + (deg > 90 ? -35 : 35),
}))

function Blossom({ x, y, size, color, turn, centre }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={-size * 0.55}
          rx={size * 0.42}
          ry={size * 0.62}
          fill={color}
          stroke="#B8664F"
          strokeWidth="0.35"
          strokeOpacity="0.6"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={size * 0.28} fill={centre} />
      <circle r={size * 0.1} fill="#6B1E2A" opacity="0.7" />
    </g>
  )
}

/**
 * Wedding crest: two interlaced initials inside a fine gold ring,
 * cradled by a garland of small blossoms, with a star at the crown.
 */
export default function Crest({ letters, className = '' }) {
  const id = `crest-${useId().replace(/:/g, '')}`
  const [first, second] = letters

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={`${first} and ${second}`}>
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8C6A3A" />
          <stop offset="45%" stopColor="#D9BD8C" />
          <stop offset="60%" stopColor="#B8935A" />
          <stop offset="100%" stopColor="#8C6A3A" />
        </linearGradient>
      </defs>

      {/* ring, open at the bottom where the sprigs sit */}
      <path
        d={`M ${C + R * Math.cos((170 * Math.PI) / 180)} ${C + R * Math.sin((170 * Math.PI) / 180)}
            A ${R} ${R} 0 1 1 ${C + R * Math.cos((10 * Math.PI) / 180)} ${C + R * Math.sin((10 * Math.PI) / 180)}`}
        fill="none"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      <circle cx={C} cy={C} r={R - 5} fill="none" stroke="#B8935A" strokeWidth="0.6" strokeDasharray="0.6 2.6" opacity="0.8" />

      {/* leaves, then blossoms on top */}
      {LEAVES.map((leaf, i) => (
        <ellipse
          key={`l${i}`}
          cx="0"
          cy="0"
          rx="3.6"
          ry="1.4"
          fill={`url(#${id}-gold)`}
          opacity="0.9"
          transform={`translate(${leaf.pos[0]} ${leaf.pos[1]}) rotate(${leaf.tilt})`}
        />
      ))}
      {BLOSSOMS.map((b, i) => (
        <Blossom key={`b${i}`} x={b.pos[0]} y={b.pos[1]} size={b.size} color={b.color} turn={b.turn} centre={`url(#${id}-gold)`} />
      ))}

      {/* crown star */}
      <path
        d={`M ${C} ${C - R - 4.5} l 1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3 z`}
        fill={`url(#${id}-gold)`}
      />

      {/* interlaced initials */}
      <text
        x={C - 9}
        y={C + 11}
        textAnchor="middle"
        fontFamily='"Cormorant Garamond", Georgia, serif'
        fontStyle="italic"
        fontWeight="600"
        fontSize="56"
        fill="#4E1520"
      >
        {first}
      </text>
      <text
        x={C + 11}
        y={C + 20}
        textAnchor="middle"
        fontFamily='"Cormorant Garamond", Georgia, serif'
        fontStyle="italic"
        fontWeight="600"
        fontSize="56"
        fill={`url(#${id}-gold)`}
      >
        {second}
      </text>
    </svg>
  )
}
