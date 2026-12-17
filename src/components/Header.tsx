import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { navigation, type NavItem } from '../content/hero'
import { easeOutExpo } from '../lib/motion'
import { Logo } from './Logo'
import { Button } from './ui/Button'

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Desktop dropdown: opens on hover or click, closes on Escape or outside click. */
function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 whitespace-nowrap rounded-sm text-sm text-fg-muted transition-colors hover:text-fg"
      >
        {item.label}
        <Chevron open={open} />
      </button>
      <AnimatePresence>
        {open && (
          <m.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: easeOutExpo }}
            className="absolute left-1/2 top-full z-20 mt-3 w-48 -translate-x-1/2 rounded-md border border-line bg-surface-1 p-1.5 shadow-2xl shadow-black/60"
          >
            {item.children?.map((child) => (
              <li key={child.label}>
                <a
                  href={child.href}
                  className="block rounded-sm px-3 py-2 text-sm text-fg-muted transition-colors hover:bg-surface-3 hover:text-fg"
                >
                  {child.label}
                </a>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)

    // Lock page scroll behind the mobile menu; close it if the viewport grows to desktop,
    // where the menu is hidden and the lock would otherwise get stuck.
    const html = document.documentElement
    const prev = { html: html.style.overflow, body: document.body.style.overflow }
    html.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    const desktop = window.matchMedia('(min-width: 1280px)')
    const onResize = (e: MediaQueryListEvent) => e.matches && setMenuOpen(false)
    desktop.addEventListener('change', onResize)

    return () => {
      document.removeEventListener('keydown', onKey)
      html.style.overflow = prev.html
      document.body.style.overflow = prev.body
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const { main, calculator, demo, signIn, signUp } = navigation

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-300 ${
        scrolled || menuOpen ? 'border-line bg-canvas/80 backdrop-blur-md' : 'border-transparent bg-canvas'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 md:h-20">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
            {main.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} />
              ) : (
                <a key={item.label} href={item.href} className="whitespace-nowrap rounded-sm text-sm text-fg-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              ),
            )}
            <Button href={calculator.href} variant="brandOutline" size="sm">
              {calculator.label}
            </Button>
          </nav>
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <Button href={demo.href} size="sm">
            {demo.label}
          </Button>
          <span className="mx-2 h-6 w-px bg-line" aria-hidden="true" />
          <Button href={signIn.href} variant="ghost" size="sm">
            {signIn.label}
          </Button>
          <Button href={signUp.href} variant="ghost" size="sm">
            {signUp.label}
          </Button>
        </div>

        <button
          type="button"
          className="relative grid size-10 place-items-center rounded-sm text-fg xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span
            className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${menuOpen ? 'rotate-45' : '-translate-y-1.5'}`}
          />
          <span className={`absolute h-0.5 w-5 bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span
            className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${menuOpen ? '-rotate-45' : 'translate-y-1.5'}`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line md:max-h-[calc(100dvh-5rem)] xl:hidden"
          >
            <div className="mx-auto max-w-7xl px-6 pb-6 pt-2">
              <ul className="divide-y divide-line">
                {main.flatMap((item) => item.children ?? [item]).map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="block py-3 text-base text-fg-muted hover:text-fg" onClick={() => setMenuOpen(false)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Button href={calculator.href} variant="brandOutline" size="lg">
                  {calculator.label}
                </Button>
                <Button href={demo.href} size="lg">
                  {demo.label}
                </Button>
                <Button href={signIn.href} variant="outline" size="lg">
                  {signIn.label}
                </Button>
                <Button href={signUp.href} variant="outline" size="lg">
                  {signUp.label}
                </Button>
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
