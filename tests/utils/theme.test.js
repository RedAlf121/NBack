import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  applyTheme,
  getSystemTheme,
  initTheme,
  isValidTheme,
  resolveSystemTheme,
} from '../../src/js/utils/theme.js'

function stubSystemPreference(prefersDark) {
  const listeners = []

  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: query === '(prefers-color-scheme: dark)' && prefersDark,
    media: query,
    addEventListener: vi.fn((event, handler) => {
      if (event === 'change') listeners.push(handler)
    }),
    removeEventListener: vi.fn(),
  }))

  return listeners
}

describe('theme helpers', () => {
  beforeEach(() => {
    document.documentElement.className = ''
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.style.colorScheme = ''
  })

  describe('isValidTheme', () => {
    it('accepts light and dark', () => {
      expect(isValidTheme('light')).toBe(true)
      expect(isValidTheme('dark')).toBe(true)
    })

    it('rejects any other value', () => {
      expect(isValidTheme('auto')).toBe(false)
      expect(isValidTheme(null)).toBe(false)
      expect(isValidTheme(undefined)).toBe(false)
    })
  })

  describe('resolveSystemTheme', () => {
    it('returns dark when the system prefers dark', () => {
      expect(resolveSystemTheme(true)).toBe('dark')
    })

    it('returns light when the system prefers light', () => {
      expect(resolveSystemTheme(false)).toBe('light')
    })
  })

  describe('getSystemTheme', () => {
    it('reads the system preference through matchMedia', () => {
      stubSystemPreference(true)
      expect(getSystemTheme()).toBe('dark')

      stubSystemPreference(false)
      expect(getSystemTheme()).toBe('light')
    })

    it('falls back to light when matchMedia is unavailable', () => {
      window.matchMedia = undefined
      expect(getSystemTheme()).toBe('light')
    })
  })

  describe('applyTheme', () => {
    it('adds the dark class and data attribute for dark', () => {
      applyTheme('dark')

      expect(document.documentElement.classList.contains('dark')).toBe(true)
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
      expect(document.documentElement.style.colorScheme).toBe('dark')
    })

    it('removes the dark class for light', () => {
      applyTheme('dark')
      applyTheme('light')

      expect(document.documentElement.classList.contains('dark')).toBe(false)
      expect(document.documentElement.getAttribute('data-theme')).toBe('light')
      expect(document.documentElement.style.colorScheme).toBe('light')
    })

    it('falls back to light for an invalid theme', () => {
      applyTheme('neon')

      expect(document.documentElement.classList.contains('dark')).toBe(false)
      expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    })
  })

  describe('initTheme', () => {
    it('applies dark when the system prefers dark', () => {
      stubSystemPreference(true)

      expect(initTheme()).toBe('dark')
      expect(document.documentElement.classList.contains('dark')).toBe(true)
    })

    it('applies light when the system prefers light', () => {
      stubSystemPreference(false)

      expect(initTheme()).toBe('light')
      expect(document.documentElement.classList.contains('dark')).toBe(false)
    })

    it('updates the page when the system preference changes', () => {
      const listeners = stubSystemPreference(false)

      initTheme()
      expect(document.documentElement.classList.contains('dark')).toBe(false)

      listeners.forEach((listener) => listener({ matches: true }))

      expect(document.documentElement.classList.contains('dark')).toBe(true)
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    })
  })
})
