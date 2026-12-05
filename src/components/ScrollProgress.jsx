import { motion, useScroll, useSpring } from 'framer-motion'

/** Phones only: a hairline of gold across the top that fills as the guest scrolls. */
export default function ScrollProgress({ ready }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left md:hidden bg-gradient-to-r from-gold-deep via-champagne to-gold shadow-[0_0_8px_rgba(217,189,140,0.8)]"
      style={{ scaleX, opacity: ready ? 1 : 0 }}
      aria-hidden="true"
    />
  )
}
