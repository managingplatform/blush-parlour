import { useEffect, useId, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useTheme } from '../../theme/ThemeProvider'
import { themes, type ThemeId } from '../../theme/themes'

interface ThemeSelectorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const themeIds = Object.keys(themes) as ThemeId[]

function firstFont(stack: string) {
  return stack.split(',')[0].trim().replace(/^"|"$/g, '')
}

function PaletteIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
      <path d="M12 3a9 9 0 1 0 0 18h1.1a2.4 2.4 0 0 0 1.7-4.1 1.5 1.5 0 0 1 1.1-2.6h1.6A3.5 3.5 0 0 0 21 10.8C21 6.5 17 3 12 3Z" />
      <circle cx="7.8" cy="11" r="1" />
      <circle cx="10.5" cy="7.5" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </svg>
  )
}

function ThemeSelector({ open, onOpenChange }: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const headingId = useId()

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) onOpenChange(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onOpenChange(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onOpenChange])

  return (
    <div
      className="lg:relative"
      onBlur={(event) => {
        if (open && event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
          onOpenChange(false)
        }
      }}
      ref={rootRef}
    >
      <button
        aria-controls={panelId}
        aria-expanded={open}
        className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-control border px-2.5 text-sm font-medium text-ink transition-[background-color,border-color,transform] duration-quick hover:bg-surface-alt active:scale-[0.98] active:bg-muted motion-reduce:transform-none sm:gap-2 sm:px-3 ${open ? 'border-ink-accent bg-surface-alt' : 'border-border-soft bg-surface'}`}
        onClick={() => onOpenChange(!open)}
        ref={triggerRef}
        type="button"
      >
        <PaletteIcon />
        <span>Theme</span>
        <span className="hidden border-l border-border-soft pl-2 text-xs text-ink-muted xl:inline">{themes[theme].name}</span>
        <svg aria-hidden="true" className={`hidden h-3.5 w-3.5 shrink-0 sm:block ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      <motion.section
        aria-labelledby={headingId}
        animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -12, scale: 0.96 }}
        className="absolute left-4 right-4 top-full z-50 mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-card border border-border-soft bg-surface p-4 text-ink shadow-soft sm:left-auto sm:right-6 sm:w-[22rem] lg:right-0"
        hidden={!open}
        id={panelId}
        initial={false}
        transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="text-heading-md text-ink" id={headingId}>Choose your gradient mood</h2>
        <p className="mt-1 text-sm leading-copy text-ink-muted">Compare warm, natural, and evening palettes for your beauty studio.</p>
        <div className="mt-4 grid gap-2.5">
          {themeIds.map((id) => {
            const definition = themes[id]
            const tokens = definition.tokens
            const selected = theme === id
            return (
              <button
                aria-describedby={`${panelId}-${id}-description ${panelId}-${id}-fonts`}
                aria-label={`${definition.name} theme`}
                aria-pressed={selected}
                className={`w-full rounded-control border p-3 text-left transition-[background-color,border-color,transform] duration-quick hover:-translate-y-0.5 hover:bg-surface-alt active:translate-y-0 active:bg-muted motion-reduce:transform-none ${selected ? 'border-ink-accent bg-surface-alt' : 'border-border-soft bg-canvas'}`}
                key={id}
                onClick={() => setTheme(id)}
                type="button"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">{definition.name}</span>
                  <span
                    aria-hidden="true"
                    className="h-5 w-20 shrink-0 rounded-pill border border-ink/20 shadow-sm"
                    style={{ backgroundImage: tokens['--gradient-swatch'] }}
                  />
                </span>
                <span className="mt-0.5 block text-xs leading-copy text-ink-muted" id={`${panelId}-${id}-description`}>{definition.description}</span>
                <span className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span aria-hidden="true" className="flex items-baseline gap-1.5 text-ink-accent">
                    <span className="text-lg leading-tight" style={{ fontFamily: tokens['--type-display'], fontWeight: tokens['--weight-display'] }}>Aa</span>
                    <span className="text-sm leading-tight" style={{ fontFamily: tokens['--type-body'] }}>Aa</span>
                  </span>
                  {selected ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-accent">
                      <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"><path d="m3 8 3 3 7-7" /></svg>
                      Selected
                    </span>
                  ) : null}
                </span>
                <span className="mt-1 block text-xs leading-label text-ink-muted" id={`${panelId}-${id}-fonts`}>{firstFont(tokens['--type-display'])} + {firstFont(tokens['--type-body'])}</span>
              </button>
            )
          })}
        </div>
      </motion.section>
    </div>
  )
}

export default ThemeSelector
