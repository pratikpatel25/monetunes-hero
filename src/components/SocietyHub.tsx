import { m } from 'framer-motion'
import { useId } from 'react'
import { easeOutExpo } from '../lib/motion'
import { NOTE_PATHS } from '../lib/brand'

/**
 * Animated diagram: royalties flow from societies on the left into Monetunes,
 * and out to more societies on the right.
 *
 * Built as one inline SVG (no images), so it is sharp at every size and costs a few KB.
 * The entrance uses Framer Motion; the looping "signals" are plain CSS
 * (stroke-dashoffset), which runs on the compositor and stops for reduced-motion users.
 */

interface Geometry {
  w: number
  h: number
  tile: number
  r: number
  xLeft: number
  xRight: number
  ys: number[]
  label: number
}

// Two geometries instead of one scaled SVG, so labels stay readable on phones.
const GEOMETRY: Record<'desktop' | 'mobile', Geometry> = {
  desktop: { w: 560, h: 380, tile: 116, r: 44, xLeft: 64, xRight: 496, ys: [66, 190, 314], label: 14 },
  mobile: { w: 360, h: 224, tile: 76, r: 29, xLeft: 38, xRight: 322, ys: [38, 112, 186], label: 10.5 },
}

const CYCLE = 3.6 // seconds, must match the CSS animations in index.css
const LOOP_START = 1.6 // let the entrance finish before signals start

interface Props {
  variant: 'desktop' | 'mobile'
  left: string[]
  right: string[]
  overflowLabel: string
  className?: string
}

export function SocietyHub({ variant, left, right, overflowLabel, className = '' }: Props) {
  const g = GEOMETRY[variant]
  const glowId = `glow-${useId().replace(/:/g, '')}`
  const cx = g.w / 2
  const cy = g.h / 2
  const half = g.tile / 2
  const tileTop = cy - half
  const tileBottom = cy + half
  const inset = g.tile * 0.16

  /** Straight line from the edge of a society circle to the edge of the centre tile. */
  const connector = (nx: number, ny: number, side: 'left' | 'right') => {
    const tx = side === 'left' ? cx - half - 3 : cx + half + 3
    const ty = Math.min(Math.max(ny, tileTop + inset), tileBottom - inset)
    const len = Math.hypot(tx - nx, ty - ny)
    const sx = nx + ((tx - nx) / len) * g.r
    const sy = ny + ((ty - ny) / len) * g.r
    return side === 'left' ? `M${sx.toFixed(1)} ${sy.toFixed(1)} L${tx} ${ty}` : `M${tx} ${ty} L${sx.toFixed(1)} ${sy.toFixed(1)}`
  }

  const rightLabels = [...right, overflowLabel]
  const nodes = [
    ...left.map((label, i) => ({ label, x: g.xLeft, y: g.ys[i], side: 'left' as const, i })),
    ...rightLabels.map((label, i) => ({ label, x: g.xRight, y: g.ys[i], side: 'right' as const, i })),
  ]

  const loopDelay = (i: number) => `${LOOP_START + i * (CYCLE / 3)}s`
  const allNames = [...left, ...right].join(', ')

  return (
    <svg
      viewBox={`0 0 ${g.w} ${g.h}`}
      role="img"
      aria-label={`Monetunes connects your catalogue to collection societies such as ${allNames} and ${overflowLabel} more.`}
      className={`h-auto w-full overflow-visible ${className}`}
    >
      <defs>
        <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Static connectors draw themselves in on load */}
      {nodes.map((n, idx) => (
        <m.path
          key={`line-${n.side}-${n.i}`}
          d={connector(n.x, n.y, n.side)}
          fill="none"
          stroke="var(--color-line)"
          strokeWidth={variant === 'desktop' ? 1.5 : 1.2}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 + idx * 0.06, ease: easeOutExpo }}
        />
      ))}

      {/* Looping signals: in from the left, out to the right */}
      {nodes.map((n) => (
        <path
          key={`pulse-${n.side}-${n.i}`}
          d={connector(n.x, n.y, n.side)}
          pathLength={1}
          stroke="var(--color-brand)"
          strokeWidth={variant === 'desktop' ? 3 : 2.25}
          filter={`url(#${glowId})`}
          className={`hub-pulse ${n.side === 'left' ? 'hub-pulse--in' : 'hub-pulse--out'}`}
          style={{ animationDelay: loopDelay(n.i) }}
        />
      ))}

      {/* Centre tile */}
      <m.g
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: easeOutExpo }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <rect
          x={cx - half - g.tile * 0.1}
          y={cy - half - g.tile * 0.1}
          width={g.tile * 1.2}
          height={g.tile * 1.2}
          rx={g.tile * 0.16}
          fill="none"
          stroke="var(--color-brand)"
          strokeOpacity={0.35}
        />
        <rect
          x={cx - half}
          y={cy - half}
          width={g.tile}
          height={g.tile}
          rx={g.tile * 0.1}
          fill="var(--color-brand)"
          filter={`url(#${glowId})`}
          className="hub-core"
        />
        <rect x={cx - half} y={cy - half} width={g.tile} height={g.tile} rx={g.tile * 0.1} fill="var(--color-brand)" />
        <svg x={cx - half * 0.62} y={cy - half * 0.62} width={g.tile * 0.62} height={g.tile * 0.62} viewBox="0 0 32 32" fill="white">
          {NOTE_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </m.g>

      {/* Society nodes */}
      {nodes.map((n, idx) => {
        const isOverflow = n.label === overflowLabel
        return (
          <m.g
            key={`node-${n.side}-${n.i}`}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35 + idx * 0.07, ease: easeOutExpo }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={g.r}
              fill="var(--color-surface-1)"
              stroke="var(--color-line)"
              strokeWidth={1.5}
              className={n.side === 'right' ? 'hub-land' : undefined}
              style={n.side === 'right' ? { animationDelay: loopDelay(n.i) } : undefined}
            />
            <text
              x={n.x}
              y={n.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill={isOverflow ? 'var(--color-brand)' : 'var(--color-fg)'}
              fontSize={isOverflow ? g.label * 1.45 : n.label.length > 5 ? g.label * 0.88 : g.label}
              fontWeight={800}
              letterSpacing={isOverflow ? '-0.02em' : '0.04em'}
            >
              {n.label}
            </text>
          </m.g>
        )
      })}
    </svg>
  )
}
