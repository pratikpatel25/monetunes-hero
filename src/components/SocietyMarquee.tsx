import { m } from 'framer-motion'
import type { HeroContent } from '../content/hero'
import { fadeUp } from '../lib/motion'

/**
 * Endless strip of society logos. The list is rendered four times and the track
 * slides by -50%, so the loop has no visible jump. Pauses on hover so people
 * can read it; reduced-motion users get a static row.
 * Logos and styling mirror monetunes.com (white-tinted, 70% opacity).
 */
export function SocietyMarquee({ content }: { content: HeroContent['societies'] }) {
  const items = [...content.logos, ...content.logos, ...content.logos, ...content.logos]

  return (
    <m.div variants={fadeUp} className="border-t border-line pt-8">
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">{content.eyebrow}</p>
      <div
        className="group relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <ul className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {items.map((logo, i) => (
            <li
              key={`${logo.name}-${i}`}
              aria-hidden={i >= content.logos.length}
              className="flex h-14 w-[112px] shrink-0 items-center justify-center md:h-20 md:w-[178px]"
            >
              <img
                src={logo.src}
                alt={i < content.logos.length ? `${logo.name} logo` : ''}
                decoding="async"
                className="max-h-full max-w-full object-contain opacity-70 transition-opacity hover:opacity-100 [filter:brightness(0)_invert(1)]"
              />
            </li>
          ))}
        </ul>
      </div>
    </m.div>
  )
}
