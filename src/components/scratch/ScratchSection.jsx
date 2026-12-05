import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ScratchCard from './ScratchCard'
import DateFace from './DateFace'
import Celebration from './Celebration'
import PostReveal from './PostReveal'
import Reveal from '../Reveal'
import { Divider } from '../ornaments/Ornaments'
import { loadFlag, saveFlag } from '../../utils/storage'
import { playUnlockChime } from '../../utils/sfx'
import { wedding } from '../../config/wedding'

export default function ScratchSection() {
  // A guest who already scratched on this device goes straight to the date and countdown.
  const [revealedBefore] = useState(() => loadFlag(wedding.storageKey))
  const [revealed, setRevealed] = useState(revealedBefore)
  const [forceReveal, setForceReveal] = useState(false)
  const cardRef = useRef(null)
  const handleReveal = useCallback(() => {
    setRevealed(true)
    saveFlag(wedding.storageKey)
    playUnlockChime()
  }, [])
  const freshReveal = revealed && !revealedBefore

  return (
    <section id="date" className="relative overflow-hidden pb-24 pt-16 sm:pb-28 sm:pt-20" aria-labelledby="date-heading">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_40%_at_50%_55%,rgba(227,201,154,0.35),transparent_70%)]"
        aria-hidden="true"
      />
      <Celebration active={freshReveal} originRef={cardRef} />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          <p className="eyebrow">{revealed ? wedding.scratch.eyebrowAfter : wedding.scratch.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="date-heading" className="mt-4 font-script text-[3.8rem] leading-[1.15] text-maroon sm:text-[5rem] md:text-[5.9rem]">
            {wedding.scratch.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <Divider className="mt-7" width="w-12 sm:w-16" />
          <p className="mt-6 font-display text-xl italic text-ink/75 sm:text-2xl">{revealed ? wedding.scratch.textAfter : wedding.scratch.text}</p>
        </Reveal>
      </div>

      <Reveal delay={0.25} y={40} amount={0.25} className="relative mt-10 flex justify-center px-6">
        {/* gold-foil mount around the card */}
        <motion.div
          ref={cardRef}
          className="relative w-full max-w-[360px] rounded-[26px] bg-gradient-to-br from-gold-light via-champagne to-gold p-[7px] shadow-card sm:max-w-[400px]"
          animate={
            freshReveal
              ? {
                  boxShadow: [
                    '0 30px 60px -28px rgba(78,21,32,0.35)',
                    '0 0 0 1px rgba(217,189,140,0.6), 0 0 70px 10px rgba(227,201,154,0.6)',
                    '0 30px 60px -28px rgba(78,21,32,0.35), 0 0 40px 2px rgba(227,201,154,0.35)',
                  ],
                }
              : {}
          }
          transition={{ duration: 2.6, ease: 'easeOut' }}
        >
          <ScratchCard
            className="aspect-[3/4] rounded-[20px]"
            onReveal={handleReveal}
            forceReveal={forceReveal}
            initiallyRevealed={revealedBefore}
            label="Scratch card hiding the wedding dates. Scratch with your finger or mouse, or press Enter to reveal."
          >
            <DateFace revealed={freshReveal} />
          </ScratchCard>
        </motion.div>
      </Reveal>

      <AnimatePresence>
        {!revealed && (
          <motion.div key="hint" className="relative mt-7 flex justify-center" exit={{ opacity: 0 }}>
            <button
              type="button"
              onClick={() => setForceReveal(true)}
              className="font-sans text-[11px] uppercase tracking-[0.25em] text-ink/50 underline decoration-gold/40 underline-offset-[6px] transition-colors hover:text-maroon"
            >
              {wedding.scratch.fallback}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="sr-only" aria-live="polite">
        {freshReveal ? `Revealed: save the date, ${wedding.date.weekdays}, ${wedding.date.label}, ${wedding.location.city}.` : ''}
      </p>

      {revealed && <PostReveal returning={revealedBefore} />}
    </section>
  )
}
