import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import FloatingPetals from './FloatingPetals'
import Crest from './ornaments/Crest'
import { BotanicalCorner, Sprig, WaxSeal } from './ornaments/Stationery'
import { couple, fullName, monogram, wedding } from '../config/wedding'

const EASE = [0.22, 1, 0.36, 1]
const SOFT_SPRING = { type: 'spring', stiffness: 60, damping: 16, mass: 1 }
const LAVENDER_PETALS = ['#D8C9F0', '#E6E0F5', '#C9B6E8', '#E3C99A']

// Envelope geometry (percentages of the envelope box).
const FLAP_DEPTH = 56 // how far the top flap reaches down
const POCKET_CLIP = `polygon(0 0, 50% ${FLAP_DEPTH}%, 100% 0, 100% 100%, 0 100%)`
const FLAP_CLIP = 'polygon(0 0, 100% 0, 50% 100%)'
// The lining sits on the flap's back and is itself turned over (rotateX 180),
// so its triangle is drawn point-up here; once the flap swings open it reads
// as a proper open flap: wide edge on the fold, point reaching upwards.
const LINING_CLIP = 'polygon(50% 0, 100% 100%, 0 100%)'

const paperGrain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.24 0 0 0 0 0.36 0 0 0 0.07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

/** Very faint gold motes drifting in the background. */
function AmbientMotes() {
  const motes = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${(i * 61) % 100}%`,
        top: `${(i * 37 + 11) % 100}%`,
        size: 2 + (i % 3),
        delay: `${(i % 8) * 0.55}s`,
        duration: `${4 + (i % 5)}s`,
      })),
    [],
  )
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {motes.map((m, i) => (
        <span
          key={i}
          className="absolute animate-twinkle rounded-full bg-gold-soft"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            animationDelay: m.delay,
            animationDuration: m.duration,
            boxShadow: '0 0 6px 1px rgba(198,165,107,0.55)',
          }}
        />
      ))}
    </div>
  )
}

/** Soft gold sparks that rise out of the envelope as the card emerges. */
function Sparks() {
  const sparks = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        x: ((i * 47) % 100) - 50,
        rise: 120 + ((i * 29) % 140),
        size: 2 + (i % 3),
        delay: 0.9 + (i % 9) * 0.07,
      })),
    [],
  )
  return (
    <div className="pointer-events-none absolute left-1/2 top-[18%] z-[7]" aria-hidden="true">
      {sparks.map((s, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#F3E3BF]"
          style={{ width: s.size, height: s.size, boxShadow: '0 0 10px 3px rgba(198,165,107,0.6)' }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: s.x * 3.2, y: -s.rise, opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, delay: s.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}

/** The ivory card tucked inside the envelope. */
function InvitationCard({ opening }) {
  const nameReveal = {
    hidden: { opacity: 0, y: 8, filter: 'blur(6px)', letterSpacing: '0.18em' },
    shown: { opacity: 1, y: 0, filter: 'blur(0px)', letterSpacing: '0.01em' },
  }

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[6px] px-4 text-center shadow-[0_12px_30px_-14px_rgba(74,59,89,0.45)]"
      style={{ backgroundColor: '#FFFDF8', backgroundImage: paperGrain }}
    >
      <div className="pointer-events-none absolute inset-[6px] rounded-[4px] border border-gold-soft/60" />
      <div className="pointer-events-none absolute inset-[10px] rounded-[3px] border border-gold-soft/25" />

      <Crest letters={monogram} className="h-[24%] w-auto" />
      <p className="mt-[3%] font-sans text-[clamp(6px,1.9vw,8.5px)] uppercase tracking-[0.28em] text-mauve">
        {wedding.intro.blessing}
      </p>
      <motion.p
        className="mt-[2%] whitespace-nowrap font-display text-[clamp(18px,6.4vw,29px)] font-medium leading-tight text-plum"
        variants={nameReveal}
        initial="hidden"
        animate={opening ? 'shown' : 'hidden'}
        transition={{ duration: 1.1, delay: 1.5, ease: EASE }}
      >
        {fullName(couple[0])} <span className="amp amp-gold">&amp;</span> {fullName(couple[1])}
      </motion.p>
      <motion.p
        className="mt-[1%] font-display text-[clamp(11px,3.4vw,15px)] italic text-plum/75"
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 1 : 0 }}
        transition={{ duration: 0.9, delay: 1.9 }}
      >
        {wedding.intro.subtitle}
      </motion.p>
    </div>
  )
}

/**
 * Opening experience: a lavender envelope sealed with gold wax. Tapping
 * "Open Your Invitation" (or the seal) breaks the seal, swings the flap open
 * in 3D, slides the card out and lifts it towards the guest before the site
 * appears. That tap also starts the background music.
 */
export default function IntroLoader({ onComplete }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState('closed') // closed → opening → reveal
  const [flapBehind, setFlapBehind] = useState(false)
  const timers = useRef([])

  useEffect(() => {
    const list = timers.current
    return () => list.forEach(clearTimeout)
  }, [])
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  const open = () => {
    if (phase !== 'closed') return
    setPhase('opening')
    if (reduce) {
      later(() => setPhase('reveal'), 200)
      later(onComplete, 900)
      return
    }
    later(() => setFlapBehind(true), 850) // flap passes vertical → tuck it behind the card
    later(() => setPhase('reveal'), 2300)
    later(onComplete, 3500)
  }

  const opening = phase !== 'closed'
  const revealing = phase === 'reveal'
  const dropAway = revealing ? { y: 70, opacity: 0 } : { y: 0, opacity: 1 }
  const dropTransition = { duration: 0.9, ease: EASE }

  let cardAnimate = { y: '0%', scale: 1 }
  let cardTransition = { duration: 0 }
  if (reduce && opening) {
    cardAnimate = { y: '-50%', scale: 1 }
    cardTransition = { duration: 0.3 }
  } else if (revealing) {
    cardAnimate = { y: '-34%', scale: 1.22 }
    cardTransition = { duration: 1.1, ease: EASE }
  } else if (opening) {
    cardAnimate = { y: '-68%', scale: 1 }
    cardTransition = { ...SOFT_SPRING, delay: 1.1 }
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{
        backgroundColor: '#FFFDF8',
        backgroundImage: `radial-gradient(120% 70% at 50% 0%, #E6E0F5 0%, #F3EEFA 45%, rgba(255,253,248,0) 80%), ${paperGrain}`,
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(3px)' }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <AmbientMotes />
      <FloatingPetals count={6} palette={LAVENDER_PETALS} />

      {/* botanical corners (outer wrappers position + mirror, inner svg sways) */}
      <div className="pointer-events-none absolute -left-6 -top-6 w-[44vw] max-w-[260px] -scale-y-100 sm:-left-4 sm:-top-4" aria-hidden="true">
        <BotanicalCorner className="w-full origin-bottom-left animate-sway" />
      </div>
      <div className="pointer-events-none absolute -right-6 -top-6 w-[44vw] max-w-[260px] -scale-100 sm:-right-4 sm:-top-4" aria-hidden="true">
        <BotanicalCorner className="w-full origin-bottom-left animate-sway" />
      </div>
      <div className="pointer-events-none absolute -bottom-6 -left-6 w-[44vw] max-w-[260px] sm:-bottom-4 sm:-left-4" aria-hidden="true">
        <BotanicalCorner className="w-full origin-bottom-left animate-sway" />
      </div>
      <div className="pointer-events-none absolute -bottom-6 -right-6 w-[44vw] max-w-[260px] -scale-x-100 sm:-bottom-4 sm:-right-4" aria-hidden="true">
        <BotanicalCorner className="w-full origin-bottom-left animate-sway" />
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-6 pt-[12vh]">
        {/* ENVELOPE */}
        <motion.div
          className="relative [perspective:1400px]"
          style={{ width: 'min(86vw, 440px, 66vh)', aspectRatio: '10 / 6.8' }}
          initial={{ opacity: 0, y: 30, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: opening ? 0 : -1.2 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
        >
          {/* soft contact shadow */}
          <motion.div
            className="absolute -bottom-6 left-[6%] right-[6%] h-10 rounded-[50%] bg-plum/25 blur-xl"
            animate={dropAway}
            transition={dropTransition}
            aria-hidden="true"
          />

          {/* back of the envelope */}
          <motion.div
            className="absolute inset-0 z-[1] rounded-[10px]"
            style={{ background: 'linear-gradient(160deg, #CDBDEA 0%, #D8C9F0 50%, #C9B6E8 100%)' }}
            animate={dropAway}
            transition={dropTransition}
          />

          {/* flap: on top until it swings past vertical, then tucked behind the card */}
          <motion.div
            className="absolute inset-x-0 top-0 [transform-style:preserve-3d]"
            style={{ height: `${FLAP_DEPTH}%`, transformOrigin: 'top center', zIndex: flapBehind ? 2 : 5 }}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: opening && !reduce ? 180 : 0, ...dropAway }}
            transition={{
              rotateX: { duration: 1, delay: 0.35, ease: [0.65, 0, 0.35, 1] },
              y: dropTransition,
              opacity: dropTransition,
            }}
          >
            {/* outer face */}
            <div
              className="absolute inset-0 [backface-visibility:hidden]"
              style={{ clipPath: FLAP_CLIP, background: 'linear-gradient(180deg, #E6E0F5 0%, #DCCEF2 100%)' }}
            >
              <div className="absolute inset-0" style={{ backgroundImage: paperGrain }} />
            </div>
            <svg
              className="absolute inset-0 h-full w-full [backface-visibility:hidden]"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 0 L50 100 L100 0" fill="none" stroke="#C6A56B" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d="M7 4 L50 90 L93 4" fill="none" stroke="#C6A56B" strokeWidth="0.8" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" opacity="0.7" />
            </svg>
            {/* inner lining, seen once the flap is open */}
            <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateX(180deg)]">
              <div
                className="absolute inset-0"
                style={{
                  clipPath: LINING_CLIP,
                  backgroundColor: '#E2D6F4',
                  backgroundImage:
                    'linear-gradient(0deg, rgba(216,201,240,0.9) 0%, rgba(243,238,250,0.65) 100%), radial-gradient(circle at 10px 10px, rgba(155,133,181,0.45) 1.4px, transparent 1.8px), radial-gradient(circle at 0 0, rgba(198,165,107,0.5) 1px, transparent 1.4px)',
                  backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                }}
              />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 100 L50 0 L100 100" fill="none" stroke="#C6A56B" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <path d="M8 97 L50 10 L92 97" fill="none" stroke="#C6A56B" strokeWidth="0.8" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" opacity="0.7" />
              </svg>
            </div>
          </motion.div>

          {/* the card inside */}
          <motion.div
            className="absolute inset-x-[4%] top-[5%] z-[3] h-[90%]"
            initial={false}
            animate={cardAnimate}
            transition={cardTransition}
          >
            <InvitationCard opening={opening} />
          </motion.div>

          {/* front pocket */}
          <motion.div className="absolute inset-0 z-[4]" animate={dropAway} transition={dropTransition}>
            <div
              className="absolute inset-0 rounded-[10px]"
              style={{
                clipPath: POCKET_CLIP,
                background: 'linear-gradient(175deg, #EEE7F8 0%, #E6E0F5 55%, #DDD1F1 100%)',
              }}
            >
              <div className="absolute inset-0" style={{ backgroundImage: paperGrain }} />
            </div>
            <svg
              className="absolute inset-0 h-full w-full"
              style={{ clipPath: POCKET_CLIP }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* fold lines + embossed gold border, clipped to the pocket shape */}
              <path d={`M0 0 L50 ${FLAP_DEPTH} L100 0`} fill="none" stroke="#9B85B5" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d={`M0 100 L40 ${FLAP_DEPTH + 10} M100 100 L60 ${FLAP_DEPTH + 10}`} fill="none" stroke="#9B85B5" strokeOpacity="0.18" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <rect x="2.4" y="3.4" width="95.2" height="93.2" rx="1.5" fill="none" stroke="#C6A56B" strokeWidth="1" strokeDasharray="1 3" vectorEffect="non-scaling-stroke" opacity="0.85" />
            </svg>
            <Sprig className="absolute bottom-[6%] left-[4%] w-[22%]" />
            <Sprig className="absolute bottom-[6%] right-[4%] w-[22%]" flip />

            {/* printed text on the envelope front */}
            <motion.div
              className="absolute inset-x-[18%] bottom-[5%] top-[75%] flex flex-col items-center justify-center text-center"
              animate={{ opacity: opening ? 0 : 1 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-sans text-[clamp(5.5px,1.7vw,8px)] uppercase tracking-[0.22em] text-mauve">{wedding.intro.blessing}</p>
              <p className="mt-0.5 whitespace-nowrap font-display text-[clamp(16px,5.2vw,25px)] font-medium leading-tight text-plum">
                {fullName(couple[0])} <span className="amp amp-gold">&amp;</span> {fullName(couple[1])}
              </p>
              <p className="font-display text-[clamp(10px,3vw,14px)] italic text-plum/70">{wedding.intro.subtitle}</p>
            </motion.div>
          </motion.div>

          {/* wax seal at the tip of the flap */}
          <div className="absolute left-1/2 z-[6] w-[17%] -translate-x-1/2 -translate-y-1/2" style={{ top: `${FLAP_DEPTH}%` }}>
            <motion.button
              type="button"
              onClick={open}
              disabled={opening}
              aria-label="Break the seal and open your invitation"
              className={`block aspect-square w-full rounded-full ${opening ? '' : 'animate-seal-glow'}`}
              animate={opening ? { scale: [1, 1.12, 0.3], rotate: -18, opacity: [1, 1, 0] } : { scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              whileHover={opening ? undefined : { scale: 1.06 }}
            >
              <WaxSeal letters={monogram} className="h-full w-full drop-shadow-[0_4px_6px_rgba(74,59,89,0.35)]" />
            </motion.button>
          </div>

          {opening && !reduce && <Sparks />}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-[clamp(28px,6vh,56px)] flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 12 }}
          animate={opening ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
          transition={{ duration: opening ? 0.4 : 1, delay: opening ? 0 : 1.1, ease: EASE }}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 animate-nudge-up text-gold-soft" aria-hidden="true">
            <path d="M6 14l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <button
            type="button"
            onClick={open}
            disabled={opening}
            autoFocus
            className="group relative overflow-hidden rounded-full border border-gold-soft/80 bg-plum px-8 py-3.5 font-sans text-[11px] font-normal uppercase tracking-[0.3em] text-ivory-warm shadow-[0_14px_30px_-14px_rgba(74,59,89,0.7)] transition-transform duration-500 hover:-translate-y-0.5 sm:text-xs"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            {wedding.intro.cta}
          </button>
          <span className="font-display text-sm italic text-plum/55">{wedding.intro.soundNote}</span>
        </motion.div>
      </div>
    </motion.div>
  )
}
