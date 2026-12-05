import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Name from './Name'
import { couple, wedding } from '../config/wedding'

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.35 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: EASE } },
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [first, second] = couple

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '12%'])
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -70])
  const textFade = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={ref}
      id="home"
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ivory-deep"
      aria-label={`${first.name} and ${second.name}`}
    >
      {/* Photograph */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={ready ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 2.4, ease: EASE }}
      >
        <motion.div style={{ y: imageY, scale: 1.06 }} className="absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet={wedding.photo.srcMobile} />
            <img
              src={wedding.photo.src}
              alt={wedding.photo.alt}
              style={{
                '--pos-mobile': wedding.photo.position,
                '--pos-desktop': wedding.photo.positionDesktop,
              }}
              className="h-full w-full object-cover [object-position:var(--pos-mobile)] md:[object-position:var(--pos-desktop)]"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
        </motion.div>
      </motion.div>

      {/* Soft wash at the top for the names, gentle shade at the foot */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-[linear-gradient(180deg,rgba(251,246,238,0.96)_0%,rgba(251,246,238,0.92)_55%,rgba(251,246,238,0.5)_78%,rgba(251,246,238,0)_100%)] md:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-ivory/90 via-ivory/55 to-transparent md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-ivory/70 to-transparent md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#2c1c12]/55 to-transparent md:hidden"
        aria-hidden="true"
      />

      {/* Names */}
      <div className="absolute inset-x-0 top-[calc(4rem+2svh)] px-6 text-center sm:top-[calc(4.5rem+4svh)] md:inset-y-0 md:left-[7%] md:right-auto md:top-0 md:flex md:items-center md:px-0 md:text-left lg:left-[9%]">
        <motion.div
          className="relative isolate"
          style={{ y: textY, opacity: textFade }}
          variants={container}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
        >
          {/* soft ivory glow behind the words so they never sit on busy photo */}
          <div
            className="pointer-events-none absolute -inset-x-4 -bottom-3 -top-4 -z-10 rounded-[50%] bg-ivory/70 blur-2xl md:-bottom-10 md:-top-6 md:-inset-x-16"
            aria-hidden="true"
          />
          <motion.p variants={item} className="eyebrow text-ink/75">
            {wedding.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-3 font-display text-[3rem] font-medium leading-[1] text-maroon-deep sm:text-7xl md:mt-6 md:text-[5.5rem] lg:text-[6.5rem]"
          >
            <span className="block">
              <Name person={first} />
            </span>
            <span className="amp amp-gold block text-[0.85em] leading-[0.95] md:text-[1.05em] md:leading-[1] md:pl-[0.6em]">&amp;</span>
            <span className="block">
              <Name person={second} />
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-1 font-script text-[2rem] leading-tight text-maroon md:mt-3 [text-shadow:0_1px_10px_rgba(251,246,238,0.9)] sm:text-[2.7rem]">
            {wedding.hero.line}
          </motion.p>

          <motion.div variants={item} className="mt-2 flex items-center justify-center gap-3 md:mt-5 md:justify-start">
            <span className="h-px w-8 bg-gold/70 sm:w-12 md:hidden" aria-hidden="true" />
            <span className="font-sans text-xs font-medium uppercase tracking-[0.38em] text-ink/85 [text-shadow:0_1px_8px_rgba(251,246,238,0.95)]">
              {wedding.location.city}
            </span>
            <span className="h-px w-8 bg-gold/70 sm:w-12" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#date"
        className="group absolute inset-x-0 bottom-6 z-10 mx-auto flex w-max flex-col items-center gap-3 text-center md:bottom-10 md:left-[7%] md:right-auto md:mx-0 md:items-start lg:left-[9%]"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <span className="font-display text-base italic text-ivory/90 transition-colors group-hover:text-champagne sm:text-lg md:text-ink/70 md:group-hover:text-maroon">
          {wedding.hero.scrollCue}
        </span>
        <span className="relative flex h-9 w-5 justify-center rounded-full border border-ivory/70 md:border-ink/40" aria-hidden="true">
          <span className="mt-1.5 h-1.5 w-1.5 animate-scroll-dot rounded-full bg-ivory md:bg-maroon/70" />
        </span>
      </motion.a>

      {/* scalloped paper edge into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-px h-3 bg-repeat-x [background-image:radial-gradient(circle_at_10px_100%,#FBF6EE_9px,transparent_9.5px)] [background-size:20px_12px]"
        aria-hidden="true"
      />
    </section>
  )
}
