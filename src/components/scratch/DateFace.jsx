import { motion } from 'framer-motion'
import { Corners, Divider } from '../ornaments/Ornaments'
import { couple, fullName, wedding } from '../../config/wedding'

const glow = {
  textShadow: ['0 0 0 rgba(227,201,154,0)', '0 0 28px rgba(227,201,154,0.95)', '0 0 10px rgba(227,201,154,0.35)'],
}

/** The ivory card face hidden under the foil. */
export default function DateFace({ revealed }) {
  const { date, location } = wedding

  return (
    <div className="paper-card relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
      <div className="pointer-events-none absolute inset-3 rounded-[14px] border border-gold/50" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-[18px] rounded-[10px] border border-gold/20" aria-hidden="true" />
      <Corners inset="inset-5" size="h-9 w-9 sm:h-10 sm:w-10" />

      <p className="eyebrow">Save the Date</p>
      <Divider className="mt-3" width="w-10 sm:w-14" />

      <p className="mt-5 font-display text-lg italic text-terracotta sm:text-xl">{date.weekdays}</p>

      <motion.p
        className="mt-1 flex items-center justify-center font-numeral leading-none text-maroon"
        animate={revealed ? glow : {}}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <span className="text-[4.5rem] sm:text-[5.25rem]">{date.days[0]}</span>
        <span className="amp amp-gold mx-2 text-[4.25rem] sm:text-[5rem]">&amp;</span>
        <span className="text-[4.5rem] sm:text-[5.25rem]">{date.days[1]}</span>
      </motion.p>

      <p className="mt-1 font-display text-3xl font-medium tracking-wide text-ink sm:text-4xl">{date.month}</p>

      <div className="mt-2 flex items-center gap-3">
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
        <span className="font-sans text-sm font-normal tracking-[0.4em] text-gold-deep">{date.year}</span>
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
      </div>

      <p className="mt-6 font-sans text-xs uppercase tracking-[0.32em] text-ink/80">
        {location.city}
        <span className="mx-2 text-gold">·</span>
        {location.region}
      </p>

      <p className="mt-4 font-display text-xl text-maroon sm:text-2xl">
        {fullName(couple[0])} <span className="amp amp-gold">&amp;</span> {fullName(couple[1])}
      </p>
    </div>
  )
}
