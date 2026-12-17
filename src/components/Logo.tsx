import { NOTE_PATHS } from '../lib/brand'

/**
 * Placeholder brand mark. Swap the <svg> for the official Monetunes logo file
 * when this goes into the production codebase.
 */
export function NoteMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      {NOTE_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 rounded-sm" aria-label="Monetunes home">
      <span className="grid size-7 place-items-center rounded-md bg-brand text-white">
        <NoteMark className="size-5" />
      </span>
      <span className="text-[19px] font-bold tracking-tight text-fg">monetunes</span>
    </a>
  )
}
