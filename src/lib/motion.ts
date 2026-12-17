import type { Transition, Variants } from 'framer-motion'

/** One easing curve for the whole hero keeps the motion feeling like one system. */
export const easeOutExpo: Transition['ease'] = [0.22, 1, 0.36, 1]

/** Parent that reveals its children one after another. */
export const stagger = (step = 0.09, delay = 0.1): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
})

/** Short fade-up with a soft blur: noticeable, never distracting. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: easeOutExpo },
  },
}
