interface ThemeTokens {
  '--surface-page': string
  '--surface-raised': string
  '--surface-alternate': string
  '--surface-muted': string
  '--surface-inverse': string
  '--content-primary': string
  '--content-secondary': string
  '--content-accent': string
  '--content-inverse': string
  '--accent-secondary': string
  '--action-primary': string
  '--action-primary-text': string
  '--action-primary-hover': string
  '--action-secondary': string
  '--action-secondary-text': string
  '--action-secondary-hover': string
  '--border-subtle': string
  '--input-background': string
  '--input-border': string
  '--focus-ring': string
  '--overlay': string
  '--shadow-card': string
  '--gradient-page': string
  '--gradient-section': string
  '--gradient-action': string
  '--gradient-frame': string
  '--gradient-swatch': string
  '--type-display': string
  '--type-body': string
  '--weight-display': string
  '--weight-body': string
  '--weight-medium': string
  '--weight-semibold': string
}

interface ThemeDefinition {
  name: string
  description: string
  colorScheme: 'light' | 'dark'
  tokens: ThemeTokens
}

export const themes = {
  'rose-atelier': {
    name: 'Rose Atelier',
    description: 'Warm, romantic and timeless.',
    colorScheme: 'light',
    tokens: {
      '--surface-page': '#fbf7f4',
      '--surface-raised': '#fffdfb',
      '--surface-alternate': '#f5e8e6',
      '--surface-muted': '#eacfd0',
      '--surface-inverse': '#352927',
      '--content-primary': '#352927',
      '--content-secondary': '#655753',
      '--content-accent': '#80585c',
      '--content-inverse': '#fbf7f4',
      '--accent-secondary': '#ad777b',
      '--action-primary': '#352927',
      '--action-primary-text': '#fbf7f4',
      '--action-primary-hover': '#4b3936',
      '--action-secondary': '#eacfd0',
      '--action-secondary-text': '#352927',
      '--action-secondary-hover': '#dfbdbe',
      '--border-subtle': '#e9dfda',
      '--input-background': '#fbf7f4',
      '--input-border': '#997d78',
      '--focus-ring': '#80585c',
      '--overlay': '#352927',
      '--shadow-card': '0 2px 12px rgb(53 41 39 / 6%)',
      '--gradient-page': 'linear-gradient(145deg, #fffaf7 0%, #fbf4f0 48%, #f5e9e5 100%)',
      '--gradient-section': 'linear-gradient(135deg, #fffdfa 0%, #fbf1ed 56%, #f3e4de 100%)',
      '--gradient-action': 'linear-gradient(110deg, #352927 0%, #624349 55%, #80585c 100%)',
      '--gradient-frame': 'linear-gradient(135deg, #e1c99f 0%, #fdf8ee 34%, #c28e87 68%, #e8d1b3 100%)',
      '--gradient-swatch': 'linear-gradient(120deg, #fffaf7 0%, #efd8d4 52%, #a66f73 100%)',
      '--type-display': '"Playfair Display", Georgia, "Times New Roman", serif',
      '--type-body': '"DM Sans", "Segoe UI", Arial, sans-serif',
      '--weight-display': '500',
      '--weight-body': '400',
      '--weight-medium': '500',
      '--weight-semibold': '600',
    },
  },
  'sage-serenity': {
    name: 'Sage Serenity',
    description: 'Natural, calm and sophisticated.',
    colorScheme: 'light',
    tokens: {
      '--surface-page': '#f5f3e8',
      '--surface-raised': '#fffdf4',
      '--surface-alternate': '#e4e8d8',
      '--surface-muted': '#dce3cf',
      '--surface-inverse': '#293729',
      '--content-primary': '#283529',
      '--content-secondary': '#4f5d4b',
      '--content-accent': '#465d3e',
      '--content-inverse': '#fff9e9',
      '--accent-secondary': '#82906a',
      '--action-primary': '#344b35',
      '--action-primary-text': '#fff9e9',
      '--action-primary-hover': '#263b29',
      '--action-secondary': '#dce3cf',
      '--action-secondary-text': '#283529',
      '--action-secondary-hover': '#cdd7bc',
      '--border-subtle': '#c7cebb',
      '--input-background': '#fffdf4',
      '--input-border': '#697a60',
      '--focus-ring': '#465d3e',
      '--overlay': '#1e2a20',
      '--shadow-card': '0 2px 12px rgb(40 53 41 / 8%)',
      '--gradient-page': 'linear-gradient(145deg, #fbfaf2 0%, #f3f4e8 50%, #e8edde 100%)',
      '--gradient-section': 'linear-gradient(135deg, #fffdf5 0%, #f3f2e4 54%, #e7eddc 100%)',
      '--gradient-action': 'linear-gradient(110deg, #344b35 0%, #3d593d 54%, #465d3e 100%)',
      '--gradient-frame': 'linear-gradient(135deg, #d6bd89 0%, #f6f1dc 34%, #879676 70%, #d4c08f 100%)',
      '--gradient-swatch': 'linear-gradient(120deg, #fbfaf2 0%, #dce5d2 52%, #718364 100%)',
      '--type-display': '"Cormorant Garamond", Georgia, "Times New Roman", serif',
      '--type-body': '"Manrope", "Segoe UI", Arial, sans-serif',
      '--weight-display': '600',
      '--weight-body': '400',
      '--weight-medium': '500',
      '--weight-semibold': '600',
    },
  },
  'noir-elegance': {
    name: 'Noir Elegance',
    description: 'Bold, refined and luxurious.',
    colorScheme: 'dark',
    tokens: {
      '--surface-page': '#211f1d',
      '--surface-raised': '#2c2926',
      '--surface-alternate': '#36322e',
      '--surface-muted': '#39332c',
      '--surface-inverse': '#191714',
      '--content-primary': '#f8f0e2',
      '--content-secondary': '#d2c4b3',
      '--content-accent': '#e4c58c',
      '--content-inverse': '#f8f0e2',
      '--accent-secondary': '#b39a73',
      '--action-primary': '#e4c58c',
      '--action-primary-text': '#211f1d',
      '--action-primary-hover': '#f0d8a9',
      '--action-secondary': '#40382d',
      '--action-secondary-text': '#f8f0e2',
      '--action-secondary-hover': '#514535',
      '--border-subtle': '#50483d',
      '--input-background': '#292622',
      '--input-border': '#8c7c62',
      '--focus-ring': '#f0d8a9',
      '--overlay': '#141311',
      '--shadow-card': '0 2px 12px rgb(0 0 0 / 25%)',
      '--gradient-page': 'linear-gradient(145deg, #211f1d 0%, #28231f 54%, #332a21 100%)',
      '--gradient-section': 'linear-gradient(135deg, #302b26 0%, #39322a 54%, #44382b 100%)',
      '--gradient-action': 'linear-gradient(110deg, #bf9f67 0%, #e4c58c 54%, #c8a86f 100%)',
      '--gradient-frame': 'linear-gradient(135deg, #e7d09f 0%, #90734d 35%, #3b332a 70%, #c9ab72 100%)',
      '--gradient-swatch': 'linear-gradient(120deg, #262320 0%, #725c3d 52%, #e1c181 100%)',
      '--type-display': '"Bodoni Moda", Georgia, "Times New Roman", serif',
      '--type-body': '"Montserrat", "Segoe UI", Arial, sans-serif',
      '--weight-display': '500',
      '--weight-body': '400',
      '--weight-medium': '500',
      '--weight-semibold': '600',
    },
  },
} as const satisfies Record<string, ThemeDefinition>

export type ThemeId = keyof typeof themes
export const DEFAULT_THEME: ThemeId = 'rose-atelier'
export const THEME_STORAGE_KEY = 'blush.theme'

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && Object.hasOwn(themes, value)
}

export function resolveTheme(value: unknown): ThemeId {
  return isThemeId(value) ? value : DEFAULT_THEME
}

export function readStoredTheme(): ThemeId {
  try {
    return typeof window === 'undefined'
      ? DEFAULT_THEME
      : resolveTheme(window.localStorage.getItem(THEME_STORAGE_KEY))
  } catch {
    return DEFAULT_THEME
  }
}

export function storeTheme(theme: ThemeId): void {
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Theme switching still works for this session when storage is unavailable.
  }
}
