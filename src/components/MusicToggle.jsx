import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { VolumeX } from 'lucide-react'
import { wedding } from '../config/wedding'
import { setSfxMuted } from '../utils/sfx'

const TARGET_VOLUME = 0.5
const FADE_MS = 1600

/** Equaliser bars that dance while the music plays. */
function Bars() {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
      {[0.55, 1, 0.7, 0.85].map((h, i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom animate-eq rounded-full bg-maroon/80"
          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  )
}

/**
 * Background music with an on/off button. Browsers block sound until the
 * guest interacts with the page, so playback starts on the first tap, click
 * or key press (the intro tap counts) unless the guest has turned it off.
 */
export default function MusicToggle({ ready }) {
  const audioRef = useRef(null)
  const fadeRef = useRef(0)
  const userOffRef = useRef(false)
  const resumeOnShowRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const fadeTo = useCallback((target, done) => {
    const audio = audioRef.current
    if (!audio) return
    cancelAnimationFrame(fadeRef.current)
    const from = audio.volume
    const start = performance.now()
    const step = (now) => {
      const t = Math.min((now - start) / FADE_MS, 1)
      audio.volume = from + (target - from) * t
      if (t < 1) fadeRef.current = requestAnimationFrame(step)
      else done?.()
    }
    fadeRef.current = requestAnimationFrame(step)
  }, [])

  const play = useCallback(() => {
    const audio = audioRef.current
    if (!audio || userOffRef.current) return Promise.resolve(false)
    audio.volume = 0
    return audio
      .play()
      .then(() => {
        setPlaying(true)
        setShowHint(false)
        fadeTo(TARGET_VOLUME)
        return true
      })
      .catch(() => false)
  }, [fadeTo])

  const pause = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    setPlaying(false)
    fadeTo(0, () => audio.pause())
  }, [fadeTo])

  // Browsers allow sound only after the guest interacts, so the first
  // tap, click or key press anywhere (including skipping the intro) starts it.
  useEffect(() => {
    const events = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']
    const remove = () => events.forEach((e) => window.removeEventListener(e, onFirstInteraction))
    const onFirstInteraction = () => {
      if (userOffRef.current) return remove()
      play().then((ok) => ok && remove())
    }
    events.forEach((e) => window.addEventListener(e, onFirstInteraction, { passive: true }))
    return remove
  }, [play])

  // Once the intro ends, try to start on our own (works where the browser
  // allows autoplay); otherwise show a gentle "Tap for music" hint.
  useEffect(() => {
    if (!ready) return
    const audio = audioRef.current
    if (!audio || !audio.paused || userOffRef.current) return
    play().then((ok) => {
      if (!ok && !userOffRef.current) setShowHint(true)
    })
  }, [ready, play])

  // Hide the hint after a few seconds.
  useEffect(() => {
    if (!showHint) return
    const t = setTimeout(() => setShowHint(false), 6000)
    return () => clearTimeout(t)
  }, [showHint])

  // Pause while the tab is in the background, resume on return.
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current
      if (!audio) return
      if (document.hidden) {
        resumeOnShowRef.current = !audio.paused
        audio.pause()
      } else if (resumeOnShowRef.current && !userOffRef.current) {
        audio.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const toggle = (event) => {
    // Don't let this click also count as the "first interaction" that starts music.
    event.stopPropagation()
    if (playing) {
      userOffRef.current = true
      setSfxMuted(true) // the sound button silences everything
      pause()
    } else {
      userOffRef.current = false
      setSfxMuted(false)
      play()
    }
  }

  return (
    <>
      <audio ref={audioRef} src={wedding.music.src} loop preload="auto" />

      <motion.div
        className="fixed bottom-5 right-4 z-40 flex items-center gap-2 sm:bottom-7 sm:right-7"
        initial={{ opacity: 0, y: 12 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <AnimatePresence>
          {showHint && !playing && (
            <motion.span
              key="hint"
              className="hidden rounded-full bg-ivory/90 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-ink/70 shadow-card backdrop-blur-md sm:inline-block"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
            >
              Tap for music
            </motion.span>
          )}
        </AnimatePresence>

        <button
          type="button"
          // Keep these from reaching the page-wide "first interaction" listener.
          onPointerDown={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? 'Turn music off' : 'Turn music on'}
          title={playing ? 'Music off' : 'Music on'}
          className="relative flex h-12 w-12 items-center justify-center gap-1 rounded-full border border-gold/60 bg-ivory/90 text-maroon shadow-card backdrop-blur-md transition-transform duration-300 hover:scale-105"
        >
          {showHint && !playing && (
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-gold/70" aria-hidden="true" />
          )}
          {playing ? <Bars /> : <VolumeX className="h-[18px] w-[18px] text-ink/70" aria-hidden="true" />}
        </button>
      </motion.div>
    </>
  )
}
