import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { hero } from './content/hero'

export default function App() {
  return (
    // LazyMotion + domAnimation loads only the animation features we use (smaller JS bundle).
    // reducedMotion="user": Framer Motion skips movement for people who ask their OS for less motion.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <a
        href="#find-royalties"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to royalty search
      </a>
      <Header />
      <main>
        <Hero content={hero} />
      </main>
      </MotionConfig>
    </LazyMotion>
  )
}
