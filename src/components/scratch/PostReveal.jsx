import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarHeart, Check } from 'lucide-react'
import { downloadCalendarEvent, googleCalendarUrl } from '../../utils/calendar'
import Countdown from './Countdown'
import { coupleName, wedding } from '../../config/wedding'

const EASE = [0.22, 1, 0.36, 1]

const event = {
  title: `${coupleName} · Wedding`,
  description: `${wedding.postReveal.message}\n${wedding.postReveal.note}.`,
  location: `${wedding.location.city}, ${wedding.location.region}`,
  startIso: wedding.date.startIso,
  endIso: wedding.date.endIso,
}

// Apple devices open a downloaded .ics straight into Apple Calendar; everywhere
// else a .ics just lands in Downloads, so those guests get Google Calendar.
const isApple =
  typeof navigator !== 'undefined' &&
  (/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

const addToGoogle = () => window.open(googleCalendarUrl(event), '_blank', 'noopener,noreferrer')
const addToApple = () => downloadCalendarEvent({ ...event, filename: 'ishani-jigar-wedding.ics' })

export default function PostReveal({ returning = false }) {
  const [saved, setSaved] = useState(false)

  const primary = isApple
    ? { label: 'Add to Apple Calendar', run: addToApple }
    : { label: 'Add to Google Calendar', run: addToGoogle }
  const secondary = isApple
    ? { label: 'Use Google Calendar instead', run: addToGoogle }
    : { label: 'Apple / Outlook calendar file (.ics)', run: addToApple }

  const handleSave = () => {
    primary.run()
    setSaved(true)
  }

  return (
    <motion.div
      className="mx-auto mt-14 max-w-xl px-6 text-center"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: returning ? 0.2 : 0.9, ease: EASE }}
    >
      <Countdown />

      <p className="mt-12 font-display text-2xl italic leading-snug text-maroon sm:text-3xl">{wedding.postReveal.message}</p>

      <div className="mt-9 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={handleSave}
          className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-gold bg-maroon px-8 py-3.5 font-sans text-sm font-normal uppercase tracking-[0.22em] text-ivory shadow-card transition-all duration-500 hover:-translate-y-0.5 hover:bg-maroon-deep"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          {saved ? <Check className="h-4 w-4" aria-hidden="true" /> : <CalendarHeart className="h-4 w-4" aria-hidden="true" />}
          {saved ? 'Added — see you there' : primary.label}
        </button>

        <button
          type="button"
          onClick={secondary.run}
          className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold-deep underline decoration-gold/40 underline-offset-4 transition-colors hover:text-maroon"
        >
          {secondary.label}
        </button>
      </div>

      <p className="mt-10 font-sans text-[11px] uppercase tracking-[0.3em] text-ink/45">{wedding.postReveal.note}</p>

      <p className="sr-only" aria-live="polite">
        {saved ? 'Wedding added to your calendar.' : ''}
      </p>
    </motion.div>
  )
}
