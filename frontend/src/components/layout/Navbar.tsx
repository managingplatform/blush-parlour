import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { businessConfig } from '../../config/business'
import { offers } from '../../config/offers'
import Button, { ButtonLink } from '../Button'
import BrandMark from './BrandMark'
import ThemeSelector from './ThemeSelector'

const navigationItems = [
  { label: 'Home', href: '#home', available: true },
  { label: 'About', href: '#about', available: true },
  { label: 'Services', href: '#services', available: true },
  { label: 'Bridal Packages', href: '#bridal-packages', available: true },
  ...(offers.length > 0 ? [{ label: 'Offers', href: '#offers', available: true }] : []),
  { label: 'Gallery', href: '#gallery', available: true },
  { label: 'Contact', href: '#contact', available: true },
] as const

function NavigationItems({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      {navigationItems.map((item) => (
        <li key={item.label}>
          {item.available ? (
            <a
              aria-current={item.label === 'Home' ? 'page' : undefined}
              className="nav-link flex min-h-11 items-center whitespace-nowrap rounded-control px-3 text-sm font-medium text-ink transition-[color,background-color,transform,box-shadow] duration-quick hover:bg-surface-alt hover:text-ink-accent lg:min-h-0 lg:px-1.5"
              href={item.href}
              onClick={onNavigate}
            >
              {item.label}
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="flex min-h-11 items-center whitespace-nowrap px-3 text-sm text-ink-muted/70 lg:min-h-0 lg:px-0"
              title={`${item.label} will be added in a later phase`}
            >
              {item.label}
            </span>
          )}
        </li>
      ))}
      <li className="pt-1 lg:ml-1 lg:pt-0">
        <ButtonLink className="min-h-11 w-full lg:min-h-10 lg:w-auto" href="#appointment-enquiry" onClick={onNavigate} size="sm">
          Enquire
        </ButtonLink>
      </li>
    </>
  )
}

function Navbar() {
  const motionPreference = useReducedMotion()
  const prefersReducedMotion = motionPreference ?? (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const [themePanelOpen, setThemePanelOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <motion.header
      animate={{ opacity: 1, y: 0 }}
      className="site-header sticky top-0 z-50 border-b border-border-soft/70 shadow-soft"
      initial={prefersReducedMotion ? false : { opacity: 0, y: -18 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex w-full max-w-wide items-center justify-between gap-2 px-4 py-4 sm:gap-4 sm:px-6 lg:px-8">
        <a
          aria-label={`${businessConfig.name}, home`}
          className="shrink-0 rounded-control"
          href="#home"
          onClick={() => { closeMenu(); setThemePanelOpen(false) }}
        >
          <BrandMark compactOnNarrow />
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2 lg:gap-3 xl:gap-5">
          <ul className="hidden items-center lg:flex lg:gap-2 xl:gap-5">
            <NavigationItems onNavigate={closeMenu} />
          </ul>
          <ThemeSelector
            open={themePanelOpen}
            onOpenChange={(open) => {
              setThemePanelOpen(open)
              if (open) setMenuOpen(false)
            }}
          />
          <Button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="h-11 w-11 p-0 lg:hidden"
            onClick={() => {
              setMenuOpen((open) => !open)
              setThemePanelOpen(false)
            }}
            ref={toggleRef}
            variant="ghost"
          >
            <span aria-hidden="true" className="flex h-5 w-5 flex-col items-center justify-center gap-1">
              {menuOpen ? (
                <>
                  <span className="h-0.5 w-5 rotate-45 bg-ink" />
                  <span className="-mt-1 h-0.5 w-5 -rotate-45 bg-ink" />
                </>
              ) : (
                <>
                  <span className="h-0.5 w-5 bg-ink" />
                  <span className="h-0.5 w-5 bg-ink" />
                  <span className="h-0.5 w-5 bg-ink" />
                </>
              )}
            </span>
          </Button>

          <ul
            aria-hidden={!menuOpen}
            className={`absolute inset-x-0 top-full flex max-h-0 flex-col gap-1 overflow-y-auto border-b border-border-soft bg-surface/95 px-4 shadow-soft backdrop-blur-xl transition-[max-height,opacity,transform,padding] duration-standard ease-brand sm:px-6 lg:hidden ${menuOpen ? 'max-h-[calc(100dvh-5rem)] translate-y-0 py-4 opacity-100' : 'pointer-events-none -translate-y-1 py-0 opacity-0'}`}
            inert={!menuOpen}
            id="primary-navigation"
          >
            <NavigationItems onNavigate={closeMenu} />
          </ul>

        </nav>
      </div>
    </motion.header>
  )
}

export default Navbar
