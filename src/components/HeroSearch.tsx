import { AnimatePresence, m } from 'framer-motion'
import { useId, useState, type FormEvent } from 'react'
import type { HeroContent } from '../content/hero'
import { parseArtistQuery } from '../lib/parseArtistQuery'
import { Button } from './ui/Button'

type Status =
  | { kind: 'idle' }
  | { kind: 'error'; message: string }
  | { kind: 'loading' }
  | { kind: 'done'; query: string; source: 'spotify' | 'name' }

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.5 13.5 3 3" strokeLinecap="round" />
    </svg>
  )
}

function Spinner() {
  return <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
}

export function HeroSearch({ content }: { content: HeroContent['search'] }) {
  const [value, setValue] = useState('')
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const inputId = useId()
  const messageId = useId()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const parsed = parseArtistQuery(value)
    if (!parsed.ok) {
      setStatus({ kind: 'error', message: parsed.message })
      return
    }
    setStatus({ kind: 'loading' })
    // Demo only: production would call the royalty-estimate API here.
    await new Promise((r) => setTimeout(r, 900))
    setStatus({ kind: 'done', query: value.trim(), source: parsed.source })
  }

  const isError = status.kind === 'error'

  return (
    <div id="find-royalties" className="max-w-xl scroll-mt-24">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          {content.label}
        </label>
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle">
            <SearchIcon />
          </span>
          <input
            id={inputId}
            type="text"
            inputMode="search"
            autoComplete="off"
            enterKeyHint="search"
            placeholder={content.placeholder}
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (status.kind !== 'idle' && status.kind !== 'loading') setStatus({ kind: 'idle' })
            }}
            aria-invalid={isError}
            aria-describedby={messageId}
            className={`h-12 w-full rounded-sm border bg-surface-1 pl-11 pr-4 text-base text-fg placeholder:text-fg-subtle transition-colors focus:outline-none focus-visible:outline-none ${
              isError ? 'border-brand' : 'border-line hover:border-fg/25 focus:border-fg/45'
            }`}
          />
        </div>
        <Button type="submit" size="lg" disabled={status.kind === 'loading'} className="sm:w-auto">
          {status.kind === 'loading' ? (
            <>
              <Spinner />
              {content.loadingCta}
            </>
          ) : (
            content.cta
          )}
        </Button>
      </form>

      <div id={messageId} aria-live="polite" className="min-h-0">
        <AnimatePresence mode="wait">
          {status.kind === 'error' && (
            <m.p
              key="error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-sm text-brand-text"
            >
              {status.message}
            </m.p>
          )}
          {status.kind === 'done' && (
            <m.p
              key="done"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-sm text-fg-muted"
            >
              <span className="font-semibold text-fg">Demo build:</span> this is where the royalty scan for{' '}
              {status.source === 'spotify' ? 'your Spotify artist profile' : <>“{status.query}”</>} would start.
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
