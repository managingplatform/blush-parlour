import assert from 'node:assert/strict'
import { after, afterEach, before, test } from 'node:test'
import { createServer } from 'vite'

let server
let themeModule
const originalWindow = Object.getOwnPropertyDescriptor(globalThis, 'window')

before(async () => {
  server = await createServer({
    configFile: false,
    envFile: false,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  })
  themeModule = await server.ssrLoadModule('/src/theme/themes.ts')
})

afterEach(() => {
  if (originalWindow) Object.defineProperty(globalThis, 'window', originalWindow)
  else delete globalThis.window
})

after(async () => {
  await server?.close()
})

test('the registry defines the three themes with matching token roles', () => {
  const { themes, DEFAULT_THEME, isThemeId, resolveTheme } = themeModule
  assert.deepEqual(Object.keys(themes), ['rose-atelier', 'sage-serenity', 'noir-elegance'])
  assert.equal(DEFAULT_THEME, 'rose-atelier')
  const roles = Object.keys(themes[DEFAULT_THEME].tokens).sort()
  for (const [id, definition] of Object.entries(themes)) {
    assert.equal(isThemeId(id), true)
    assert.deepEqual(Object.keys(definition.tokens).sort(), roles)
    for (const gradient of [
      '--gradient-page',
      '--gradient-header',
      '--gradient-hero',
      '--gradient-section',
      '--gradient-section-alt',
      '--gradient-card',
      '--gradient-action',
      '--gradient-action-secondary',
      '--gradient-display',
      '--gradient-frame',
      '--gradient-footer',
      '--gradient-swatch',
    ]) {
      assert.match(definition.tokens[gradient], /^linear-gradient\(/, `${id} ${gradient} should be a CSS gradient`)
    }
  }
  assert.equal(isThemeId('unknown'), false)
  assert.equal(isThemeId(null), false)
  assert.equal(resolveTheme('unknown'), DEFAULT_THEME)
})

function gradientColors(value) {
  const colors = value.match(/#[0-9a-f]{6}/gi) ?? []
  assert.ok(colors.length >= 2, `Expected at least two color stops in ${value}`)
  return colors
}

test('gradient text and action colors retain readable contrast at every color stop', () => {
  for (const [id, { tokens }] of Object.entries(themeModule.themes)) {
    const textColors = ['--content-primary', '--content-secondary', '--content-accent']
    const surfaceGradients = ['--gradient-page', '--gradient-section', '--gradient-section-alt', '--gradient-card']
    for (const foreground of textColors) {
      for (const gradient of surfaceGradients) {
        for (const background of gradientColors(tokens[gradient])) {
          const ratio = contrast(tokens[foreground], background)
          assert.ok(ratio >= 4.5, `${id} ${foreground} on ${gradient} stop ${background} has contrast ${ratio.toFixed(2)}`)
        }
      }
    }

    for (const [foreground, gradient] of [
      ['--action-primary-text', '--gradient-action'],
      ['--action-secondary-text', '--gradient-action-secondary'],
      ['--content-primary', '--gradient-header'],
      ['--content-inverse', '--gradient-footer'],
    ]) {
      for (const background of gradientColors(tokens[gradient])) {
        const ratio = contrast(tokens[foreground], background)
        assert.ok(ratio >= 4.5, `${id} ${foreground} on ${gradient} stop ${background} has contrast ${ratio.toFixed(2)}`)
      }
    }

    for (const foreground of gradientColors(tokens['--gradient-display'])) {
      for (const background of gradientColors(tokens['--gradient-hero'])) {
        const ratio = contrast(foreground, background)
        assert.ok(ratio >= 3, `${id} display color ${foreground} on hero stop ${background} has contrast ${ratio.toFixed(2)}`)
      }
    }
  }
})

test('themes persist, with safe fallbacks for invalid or unavailable storage', () => {
  const { themes, DEFAULT_THEME, THEME_STORAGE_KEY, readStoredTheme, storeTheme } = themeModule
  const values = new Map()
  globalThis.window = {
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
  }
  assert.equal(readStoredTheme(), DEFAULT_THEME)
  for (const id of Object.keys(themes)) {
    storeTheme(id)
    assert.equal(readStoredTheme(), id)
    assert.equal(values.get(THEME_STORAGE_KEY), id)
  }
  values.set(THEME_STORAGE_KEY, 'invalid-theme')
  assert.equal(readStoredTheme(), DEFAULT_THEME)
  globalThis.window = { get localStorage() { throw new Error('Storage unavailable') } }
  assert.equal(readStoredTheme(), DEFAULT_THEME)
  assert.doesNotThrow(() => storeTheme('noir-elegance'))
})

function luminance(hex) {
  const channels = hex.slice(1).match(/\w\w/g).map((part) => parseInt(part, 16) / 255)
  return channels
    .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0)
}

function contrast(first, second) {
  const a = luminance(first)
  const b = luminance(second)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

test('text, controls and focus tokens meet their contrast thresholds', () => {
  const pairs = [
    ['--content-primary', '--surface-page', 4.5],
    ['--content-secondary', '--surface-page', 4.5],
    ['--content-secondary', '--surface-raised', 4.5],
    ['--content-secondary', '--surface-alternate', 4.5],
    ['--content-secondary', '--surface-muted', 4.5],
    ['--content-accent', '--surface-page', 4.5],
    ['--content-accent', '--surface-raised', 4.5],
    ['--content-accent', '--surface-alternate', 4.5],
    ['--action-primary-text', '--action-primary', 4.5],
    ['--action-primary-text', '--action-primary-hover', 4.5],
    ['--action-secondary-text', '--action-secondary', 4.5],
    ['--action-secondary-text', '--action-secondary-hover', 4.5],
    ['--content-inverse', '--surface-inverse', 4.5],
    ['--content-primary', '--input-background', 4.5],
    ['--input-border', '--input-background', 3],
    ['--focus-ring', '--surface-page', 3],
    ['--focus-ring', '--surface-raised', 3],
    ['--focus-ring', '--surface-alternate', 3],
  ]
  for (const [id, { tokens }] of Object.entries(themeModule.themes)) {
    for (const [foreground, background, minimum] of pairs) {
      const ratio = contrast(tokens[foreground], tokens[background])
      assert.ok(ratio >= minimum, `${id} ${foreground} on ${background} has contrast ${ratio.toFixed(2)}`)
    }
  }
})
