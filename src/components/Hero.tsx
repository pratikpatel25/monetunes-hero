import { m } from 'framer-motion'
import type { HeroContent } from '../content/hero'
import { easeOutExpo, fadeUp, stagger } from '../lib/motion'
import { HeroSearch } from './HeroSearch'
import { SocietyHub } from './SocietyHub'
import { SocietyMarquee } from './SocietyMarquee'
import { Button } from './ui/Button'

export function Hero({ content }: { content: HeroContent }) {
  const { headline, subheadline, search, secondary, hub, societies } = content

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Background: soft brand glow behind the diagram + faint grid, both fade out at the edges */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[8%] h-[520px] w-[620px] rounded-full bg-brand/10 blur-[120px] lg:right-[2%]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
          }}
        />
      </div>

      <m.div
        variants={stagger()}
        initial="hidden"
        animate="show"
        className="mx-auto flex min-h-[calc(100dvh-64px)] max-w-7xl flex-col px-6 md:min-h-[calc(100dvh-80px)]"
      >
        <div className="flex flex-1 flex-col justify-center pb-12 pt-12 md:pt-20 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-16">
            {/* Copy + search */}
            <div>
              <m.h1
                id="hero-title"
                variants={fadeUp}
                className="max-w-2xl text-balance text-[2.75rem] font-extrabold leading-[0.98] tracking-tight text-fg sm:text-6xl lg:text-7xl"
              >
                {headline.lead}{' '}
                <m.span
                  className="relative inline-block"
                  // Explicit rgb values (same as the theme tokens) so Framer Motion can interpolate them.
                  initial={{ color: 'rgb(250, 250, 250)' }}
                  animate={{ color: 'rgb(213, 26, 54)' }}
                  transition={{ duration: 0.6, delay: 0.75, ease: easeOutExpo }}
                >
                  {headline.highlight}
                  <m.span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[0.07em] w-full origin-left rounded-full bg-brand/70"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.9, ease: easeOutExpo }}
                  />
                </m.span>
                {headline.trail}
              </m.h1>

              <m.p
                variants={fadeUp}
                className="mt-6 max-w-[48ch] text-base leading-relaxed text-fg-muted md:mt-7 md:text-lg"
              >
                {subheadline}
              </m.p>

              <m.div variants={fadeUp} className="mt-8">
                <HeroSearch content={search} />
              </m.div>

              <m.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-sm text-fg-muted">{secondary.prompt}</span>
                <Button href={secondary.href} variant="outline" size="sm">
                  {secondary.cta}
                </Button>
              </m.div>
            </div>

            {/* Diagram: compact version on phones (the live site hides it), full on tablet/desktop */}
            <m.div variants={fadeUp} className="mx-auto w-full max-w-[560px]">
              <SocietyHub variant="mobile" {...hub} className="sm:hidden" />
              <SocietyHub variant="desktop" {...hub} className="hidden sm:block" />
            </m.div>
          </div>
        </div>

        <div className="pb-10">
          <SocietyMarquee content={societies} />
        </div>
      </m.div>
    </section>
  )
}
