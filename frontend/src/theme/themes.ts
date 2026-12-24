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
  '--gradient-header': string
  '--gradient-hero': string
  '--gradient-section': string
  '--gradient-section-alt': string
  '--gradient-card': string
  '--gradient-action': string
  '--gradient-action-secondary': string
  '--gradient-display': string
  '--gradient-frame': string
  '--gradient-footer': string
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
      '--content-secondary': '#5c4d49',
      '--content-accent': '#704249',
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
      '--gradient-page': 'linear-gradient(135deg, #fff5f1 0%, #f6e1de 52%, #efcfce 100%)',
      '--gradient-header': 'linear-gradient(105deg, color-mix(in srgb, #fffdfb 88%, transparent) 0%, color-mix(in srgb, #f1d5d4 72%, transparent) 100%)',
      '--gradient-hero': 'linear-gradient(125deg, #fff4ef 0%, #f4d2d0 52%, #e9b9be 100%)',
      '--gradient-section': 'linear-gradient(130deg, #fff8f4 0%, #f7e0dd 52%, #efd0cf 100%)',
      '--gradient-section-alt': 'linear-gradient(135deg, #fff6ee 0%, #f2ded5 52%, #e9c4c4 100%)',
      '--gradient-card': 'linear-gradient(145deg, #fffdfa 0%, #fbefec 55%, #f4e0df 100%)',
      '--gradient-action': 'linear-gradient(110deg, #743c49 0%, #98505e 54%, #6f3442 100%)',
      '--gradient-action-secondary': 'linear-gradient(110deg, #f3d9d5 0%, #e9c2c2 50%, #f0d7c3 100%)',
      '--gradient-display': 'linear-gradient(105deg, #75414c 0%, #8b4551 52%, #75414c 100%)',
      '--gradient-frame': 'linear-gradient(135deg, #dbb878 0%, #fff3dc 30%, #c77b86 68%, #e9c68d 100%)',
      '--gradient-footer': 'linear-gradient(115deg, #352927 0%, #623840 54%, #352927 100%)',
      '--gradient-swatch': 'linear-gradient(120deg, #fff8f4 0%, #e9c2c2 48%, #8e4653 100%)',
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
      '--gradient-page': 'linear-gradient(135deg, #faf9ef 0%, #e9eddd 52%, #d5e0cc 100%)',
      '--gradient-header': 'linear-gradient(105deg, color-mix(in srgb, #fffef7 88%, transparent) 0%, color-mix(in srgb, #d6e0d0 72%, transparent) 100%)',
      '--gradient-hero': 'linear-gradient(125deg, #faf9ef 0%, #dfe8d2 52%, #c4d5c3 100%)',
      '--gradient-section': 'linear-gradient(130deg, #fffdf3 0%, #e7ecd9 52%, #d4e0cf 100%)',
      '--gradient-section-alt': 'linear-gradient(135deg, #f6f7e9 0%, #e3e8d5 52%, #cbd9c7 100%)',
      '--gradient-card': 'linear-gradient(145deg, #fffef7 0%, #f0f3e7 55%, #dfe8d9 100%)',
      '--gradient-action': 'linear-gradient(110deg, #244d39 0%, #39704b 54%, #214332 100%)',
      '--gradient-action-secondary': 'linear-gradient(110deg, #dce7d0 0%, #c6d9c5 50%, #e5e8ce 100%)',
      '--gradient-display': 'linear-gradient(105deg, #355a3b 0%, #46643f 52%, #355a3b 100%)',
      '--gradient-frame': 'linear-gradient(135deg, #d6b66e 0%, #f7f0d4 30%, #8fa783 68%, #d4bd7c 100%)',
      '--gradient-footer': 'linear-gradient(115deg, #293729 0%, #3f5640 54%, #26382d 100%)',
      '--gradient-swatch': 'linear-gradient(120deg, #faf9ef 0%, #c6d9c5 48%, #536c4d 100%)',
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
      '--gradient-page': 'linear-gradient(135deg, #201e1c 0%, #322921 52%, #493727 100%)',
      '--gradient-header': 'linear-gradient(105deg, color-mix(in srgb, #292622 88%, transparent) 0%, color-mix(in srgb, #4b3928 74%, transparent) 100%)',
      '--gradient-hero': 'linear-gradient(125deg, #211f1d 0%, #382c24 52%, #60492f 100%)',
      '--gradient-section': 'linear-gradient(130deg, #292521 0%, #3b3028 52%, #51412f 100%)',
      '--gradient-section-alt': 'linear-gradient(135deg, #252321 0%, #43352a 52%, #59442d 100%)',
      '--gradient-card': 'linear-gradient(145deg, #2b2824 0%, #383028 55%, #4b3a2a 100%)',
      '--gradient-action': 'linear-gradient(110deg, #b58b50 0%, #e2c47f 54%, #bf9456 100%)',
      '--gradient-action-secondary': 'linear-gradient(110deg, #493b2d 0%, #695331 50%, #493b2d 100%)',
      '--gradient-display': 'linear-gradient(105deg, #c39b5d 0%, #f0d69b 52%, #c39b5d 100%)',
      '--gradient-frame': 'linear-gradient(135deg, #ecd59f 0%, #9f7b48 30%, #3f352a 68%, #d9b66f 100%)',
      '--gradient-footer': 'linear-gradient(115deg, #191714 0%, #392b1e 54%, #1e1a16 100%)',
      '--gradient-swatch': 'linear-gradient(120deg, #262320 0%, #725638 48%, #e1c181 100%)',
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
