import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Divider, Lotus, Mandala } from './ornaments/Ornaments'
import Reveal from './Reveal'
import { wedding } from '../config/wedding'

const ARCH = 'rounded-t-[999px] rounded-b-[22px]'

/** A brass diya with a softly flickering flame. */
function Diya({ className = '' }) {
  return (
    <div className={`pointer-events-none flex flex-col items-center ${className}`} aria-hidden="true">
      <div className="relative h-10 w-6">
        <span className="absolute bottom-0 left-1/2 h-16 w-16 -translate-x-1/2 translate-y-3 rounded-full bg-[#ffcf7a]/40 blur-xl" />
        <svg viewBox="0 0 24 40" className="absolute inset-0 h-full w-full origin-bottom animate-flicker">
          <defs>
            <radialGradient id="diya-flame" cx="50%" cy="70%" r="60%">
              <stop offset="0%" stopColor="#FFF6D8" />
              <stop offset="45%" stopColor="#FFC65C" />
              <stop offset="100%" stopColor="#E8742F" />
            </radialGradient>
          </defs>
          <path d="M12 2C16 12 19 20 19 27a7 7 0 0 1-14 0C5 20 8 12 12 2z" fill="url(#diya-flame)" />
          <path d="M12 16c2 5 3 8 3 11a3 3 0 0 1-6 0c0-3 1-6 3-11z" fill="#FFF8E6" opacity="0.85" />
        </svg>
      </div>
      <svg viewBox="0 0 64 22" className="-mt-1 h-6 w-16">
        <path d="M2 4h60c-3 10-14 16-30 16S5 14 2 4z" fill="#B8935A" />
        <path d="M2 4h60c-1 3-3 5-5 7H7C5 9 3 7 2 4z" fill="#D9BD8C" />
        <path d="M2 4h60" stroke="#8C6A3A" strokeWidth="1.2" />
        <circle cx="32" cy="13" r="1.6" fill="#6B1E2A" />
        <circle cx="24" cy="12" r="1" fill="#6B1E2A" />
        <circle cx="40" cy="12" r="1" fill="#6B1E2A" />
      </svg>
    </div>
  )
}

/** One half of the arched temple doors. */
function Door({ side, progress }) {
  const isLeft = side === 'left'
  const rotateY = useTransform(progress, [0.04, 0.42], [0, isLeft ? -84 : 84])
  const opacity = useTransform(progress, [0.34, 0.46], [1, 0])

  return (
    <motion.div
      style={{ rotateY, opacity, transformOrigin: isLeft ? 'left center' : 'right center' }}
      className={`absolute inset-y-0 w-1/2 overflow-hidden bg-maroon shadow-card ${
        isLeft ? 'left-0 rounded-bl-[22px] rounded-tl-[999px]' : 'right-0 rounded-br-[22px] rounded-tr-[999px]'
      }`}
      aria-hidden="true"
    >
      {/* brass studs */}
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle,#D9BD8C_1.2px,transparent_1.6px)] [background-size:22px_22px]" />
      <div
        className={`absolute inset-2.5 border border-gold/60 ${
          isLeft ? 'rounded-bl-[16px] rounded-tl-[999px] border-r-0' : 'rounded-br-[16px] rounded-tr-[999px] border-l-0'
        }`}
      />
      <div className={`absolute top-1/2 aspect-square w-[160%] -translate-y-1/2 ${isLeft ? '-right-[80%]' : '-left-[80%]'}`}>
        <Mandala className="h-full w-full opacity-80" />
      </div>
      {/* ring handle */}
      <span
        className={`absolute top-[58%] h-7 w-7 rounded-full border-[3px] border-gold-light shadow-[0_2px_6px_rgba(0,0,0,0.35)] ${
          isLeft ? 'right-3' : 'left-3'
        }`}
      />
    </motion.div>
  )
}

/** Each line of the invitation fades up at its own point in the scroll. */
function Line({ progress, start, children, className = '' }) {
  const opacity = useTransform(progress, [start, start + 0.1], [0, 1])
  const y = useTransform(progress, [start, start + 0.12], [18, 0])
  return (
    <motion.div style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  )
}

function StaticLine({ children, className = '' }) {
  return <div className={className}>{children}</div>
}

function CardFace({ progress, animated }) {
  const Wrap = animated ? Line : StaticLine

  return (
    <div className={`paper-card relative overflow-hidden ${ARCH} px-7 pb-12 pt-24 text-center shadow-card sm:px-14 sm:pb-16 sm:pt-32`}>
      {/* double arch inlay */}
      <div className={`pointer-events-none absolute inset-3 ${ARCH} border border-gold/50`} aria-hidden="true" />
      <div className={`pointer-events-none absolute inset-[18px] ${ARCH} border border-gold/20`} aria-hidden="true" />
      {/* faint mandala crown inside the arch */}
      <div className="pointer-events-none absolute -top-[30%] left-1/2 aspect-square w-[90%] -translate-x-1/2 opacity-[0.12]" aria-hidden="true">
        <Mandala className="h-full w-full" />
      </div>

      <Wrap progress={progress} start={0.2} className="relative">
        <Lotus className="mx-auto h-9 w-14" />
        <p className="mt-3 font-display text-xl text-terracotta sm:text-2xl" lang="sa">
          {wedding.invitation.auspicious}
        </p>
      </Wrap>
      <Wrap progress={progress} start={0.26} className="relative">
        <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-maroon sm:text-5xl">
          {wedding.invitation.heading}
        </h2>
      </Wrap>
      <Wrap progress={progress} start={0.32} className="relative">
        <p className="mx-auto mt-4 max-w-md font-display text-lg leading-relaxed text-ink/80 sm:text-2xl">
          {wedding.invitation.body}
        </p>
      </Wrap>
      <Wrap progress={progress} start={0.38} className="relative">
        <Divider className="mt-8" width="w-12 sm:w-20" />
        <p className="eyebrow mt-5 text-[10px] text-gold-deep sm:text-[11px]">{wedding.invitation.signature}</p>
      </Wrap>
    </div>
  )
}

/**
 * Section 2: arched temple doors swing open on scroll to reveal the
 * invitation, flanked by diyas, with a slow mandala turning behind.
 */
export default function InvitationUnfold() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const cardScale = useTransform(scrollYProgress, [0, 0.42], [0.92, 1])
  const glow = useTransform(scrollYProgress, [0.1, 0.45], [0, 1])

  const backdrop = (
    <>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_55%,rgba(231,195,188,0.45),transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[150vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.10]"
        aria-hidden="true"
      >
        <div className="h-full w-full animate-spin-slow">
          <Mandala className="h-full w-full" />
        </div>
      </div>
    </>
  )

  const stage = (progress, animated) => (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative [perspective:1600px]">
        <CardFace progress={progress} animated={animated} />
        {animated && (
          <>
            <Door side="left" progress={progress} />
            <Door side="right" progress={progress} />
          </>
        )}
      </div>
      <Diya className="absolute -bottom-2 -left-3 sm:-left-16" />
      <Diya className="absolute -bottom-2 -right-3 sm:-right-16" />
    </div>
  )

  if (reduce) {
    return (
      <section id="invitation" className="relative overflow-hidden px-5 py-16">
        {backdrop}
        <Reveal className="relative">{stage(null, false)}</Reveal>
      </section>
    )
  }

  return (
    <section ref={ref} id="invitation" className="relative h-[170vh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden px-6 pt-16">
        {backdrop}
        <motion.div
          style={{ opacity: glow }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/40 blur-3xl"
          aria-hidden="true"
        />
        <motion.div style={{ scale: cardScale }} className="relative w-full">
          {stage(scrollYProgress, true)}
        </motion.div>
      </div>
    </section>
  )
}
