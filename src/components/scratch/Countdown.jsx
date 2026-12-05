import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { wedding } from '../../config/wedding'

const UNITS = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
]

function timeLeft(target) {
  const ms = Math.max(0, target - Date.now())
  const s = Math.floor(ms / 1000)
  return {
    done: ms === 0,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}

function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const [left, setLeft] = useState(() => timeLeft(target))
  useEffect(() => {
    const id = setInterval(() => setLeft(timeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])
  return left
}

/** A gently ticking digit: each new value drifts up into place. */
function Value({ value, pad }) {
  const text = pad ? String(value).padStart(2, '0') : String(value)
  return (
    <span className="relative inline-flex h-[1.1em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: '60%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-60%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** Live countdown to the wedding, shown once the date has been revealed. */
export default function Countdown() {
  const left = useCountdown(wedding.date.countdownTo)

  if (left.done) {
    return (
      <p className="font-display text-2xl italic text-maroon sm:text-3xl" role="status">
        {wedding.countdown.done}
      </p>
    )
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <p className="eyebrow">{wedding.countdown.eyebrow}</p>
      <div
        className="relative mt-5 grid grid-cols-4 rounded-2xl border border-gold/40 bg-ivory/70 px-2 py-5 shadow-[0_20px_40px_-30px_rgba(78,21,32,0.45)] backdrop-blur-sm sm:py-6"
        role="timer"
        aria-label={`${left.days} days, ${left.hours} hours and ${left.minutes} minutes to go`}
      >
        <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-gold/15" aria-hidden="true" />
        {UNITS.map(({ key, label }, i) => (
          <div
            key={key}
            className={`flex flex-col items-center ${i ? 'border-l border-gold/25' : ''}`}
            aria-hidden="true"
          >
            <span className="font-numeral text-[2rem] leading-none tabular-nums text-maroon sm:text-[2.6rem]">
              <Value value={left[key]} pad={key !== 'days'} />
            </span>
            <span className="mt-2 font-sans text-[9px] uppercase tracking-[0.28em] text-ink/55 sm:text-[10px]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
