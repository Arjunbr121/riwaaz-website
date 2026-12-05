import Reveal from './Reveal'
import { Divider } from './ornaments/Ornaments'
import { couple, fullName, wedding } from '../config/wedding'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#2c1c12] pb-16 pt-20 text-center text-ivory">
      <Reveal className="relative px-6">
        <p className="eyebrow text-champagne/80">With love &amp; gratitude</p>
        <p className="mt-5 font-display text-4xl font-medium sm:text-6xl">
          {fullName(couple[0])} <span className="amp amp-light">&amp;</span> {fullName(couple[1])}
        </p>
        <Divider className="mt-7" width="w-10 sm:w-16" />
        <p className="mt-5 font-sans text-xs uppercase tracking-[0.35em] text-champagne/70">
          {wedding.location.city} · {wedding.location.region}
        </p>
      </Reveal>
    </footer>
  )
}
