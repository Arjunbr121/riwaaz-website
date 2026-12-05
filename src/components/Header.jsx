import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Crest from './ornaments/Crest'
import { couple, fullName, monogram, wedding } from '../config/wedding'

/**
 * Slim sticky header: transparent over the photo's bright sky,
 * frosted ivory once the page scrolls.
 */
export default function Header({ ready }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-40"
      initial={{ opacity: 0, y: -16 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
    >
      <div
        className={`transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? 'border-b border-gold/25 bg-ivory/85 shadow-[0_8px_30px_-20px_rgba(44,28,18,0.4)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[4.5rem] sm:px-8" aria-label="Main">
          <a href="#home" className="group flex items-center gap-3" aria-label={`${couple.map(fullName).join(' and ')}, back to top`}>
            <Crest
              letters={monogram}
              className="h-12 w-12 transition-transform duration-700 ease-out group-hover:rotate-[8deg] sm:h-14 sm:w-14"
            />
            <span className="hidden flex-col leading-none sm:flex" aria-hidden="true">
              <span className="font-display text-xl italic text-maroon-deep">
                {fullName(couple[0])} <span className="amp amp-gold">&amp;</span> {fullName(couple[1])}
              </span>
              <span className="mt-1.5 font-sans text-[9px] uppercase tracking-[0.35em] text-ink/55">
                {wedding.location.city}
              </span>
            </span>
          </a>

          <a
            href="#date"
            className="rounded-full border border-gold/50 bg-ivory/40 px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.22em] text-ink/75 backdrop-blur-sm transition-colors hover:border-gold hover:text-maroon sm:text-[11px]"
          >
            Save the Date
          </a>
        </nav>
      </div>
    </motion.header>
  )
}
