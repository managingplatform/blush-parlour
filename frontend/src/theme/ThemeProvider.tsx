import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { DEFAULT_THEME, isThemeId, readStoredTheme, storeTheme, themes, type ThemeId } from './themes'

interface ThemeContextValue {
  theme: ThemeId
  setTheme: (theme: ThemeId) => boolean
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function applyTheme(theme: ThemeId) {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const definition = themes[theme]
  root.dataset.theme = theme
  root.style.colorScheme = definition.colorScheme
  for (const [property, value] of Object.entries(definition.tokens)) {
    root.style.setProperty(property, value)
  }

  const themeColor = document.querySelector('meta[name="theme-color"]')
  themeColor?.setAttribute('content', definition.tokens['--surface-page'])
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The server and the first client render share the same state for hydration.
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME)

  useBrowserLayoutEffect(() => {
    const savedTheme = readStoredTheme()
    applyTheme(savedTheme)
    setThemeState(savedTheme)
  }, [])

  const setTheme = useCallback((nextTheme: ThemeId) => {
    if (!isThemeId(nextTheme)) return false
    applyTheme(nextTheme)
    setThemeState(nextTheme)
    storeTheme(nextTheme)
    return true
  }, [])

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}
