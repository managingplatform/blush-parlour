import { useEffect, useRef, useState } from 'react'
import { businessConfig } from '../../config/business'
import { offers } from '../../config/offers'
import Button, { ButtonLink } from '../Button'
import BrandMark from './BrandMark'

const navigationItems = [
  { label: 'Home', href: '#home', available: true },
  { label: 'About', href: '#about', available: true },
  { label: 'Services', href: '#services', available: true },
  { label: 'Bridal Packages', href: '#bridal-packages', available: true },
  ...(offers.length > 0 ? [{ label: 'Offers', href: '#offers', available: true }] : []),
  { label: 'Gallery', href: '#gallery', available: true },
  { label: 'Contact', href: '#contact', available: true },
] as const

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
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
    <header className="sticky top-0 z-50 border-b border-border-soft/70 bg-canvas/95 shadow-soft backdrop-blur-xl supports-[backdrop-filter:blur(1px)]:bg-canvas/80">
      <div className="mx-auto flex w-full max-w-wide items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          aria-label={`${businessConfig.name}, home`}
          className="shrink-0 rounded-control"
          href="#home"
          onClick={closeMenu}
        >
          <BrandMark />
        </a>

        <nav aria-label="Primary navigation" className="flex items-center">
          <Button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="h-11 w-11 p-0 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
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
            className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-border-soft bg-surface/95 px-4 py-4 shadow-soft backdrop-blur-xl sm:px-6 lg:static lg:flex lg:flex-row lg:items-center lg:gap-5 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none xl:gap-7`}
            id="primary-navigation"
          >
            {navigationItems.map((item) => (
              <li key={item.label}>
                {item.available ? (
                  <a
                    aria-current={item.label === 'Home' ? 'page' : undefined}
                    className="flex min-h-11 items-center rounded-control px-3 text-sm font-medium text-ink transition-colors duration-quick hover:bg-blush/50 hover:text-ink-accent lg:min-h-0 lg:px-0 lg:hover:bg-transparent"
                    href={item.href}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="flex min-h-11 items-center px-3 text-sm text-ink-muted/70 lg:min-h-0 lg:px-0"
                    title={`${item.label} will be added in a later phase`}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            ))}
            <li className="pt-1 lg:ml-1 lg:pt-0">
              <ButtonLink className="min-h-11 w-full lg:min-h-10 lg:w-auto" href="#appointment-enquiry" onClick={closeMenu} size="sm">
                Enquire
              </ButtonLink>
            </li>
          </ul>

        </nav>
      </div>
    </header>
  )
}

export default Navbar
