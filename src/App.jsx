import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import IntroLoader from './components/IntroLoader'
import Header from './components/Header'
import Hero from './components/Hero'
import ScratchSection from './components/scratch/ScratchSection'
import Footer from './components/Footer'
import FloatingPetals from './components/FloatingPetals'
import MusicToggle from './components/MusicToggle'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const finishIntro = useCallback(() => setIntroDone(true), [])

  // Hold the page still while the intro plays.
  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = introDone ? '' : 'hidden'
    if (!introDone) window.scrollTo(0, 0)
    return () => {
      root.style.overflow = ''
    }
  }, [introDone])

  return (
    <>
      <AnimatePresence>{!introDone && <IntroLoader key="intro" onComplete={finishIntro} />}</AnimatePresence>

      <ScrollProgress ready={introDone} />
      <Header ready={introDone} />
      {/* Petals drift over the whole page, all the way down. */}
      <FloatingPetals fixed count={6} />

      <main className="paper">
        <Hero ready={introDone} />
        <ScratchSection />
      </main>
      <Footer />
      <MusicToggle ready={introDone} />
    </>
  )
}
