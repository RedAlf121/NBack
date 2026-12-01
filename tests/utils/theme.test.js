import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  applyTheme,
  getCurrentTheme,
  getSystemTheme,
  initTheme,
  isValidTheme,
  nextTheme,
  resolveInitialTheme,
  resolveSystemTheme,
} from '../../src/js/utils/theme.js'
import { getStoredTheme, saveTheme } from '../../src/js/utils/storage.js'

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
    localStorage.clear()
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

  describe('resolveInitialTheme', () => {
    it('keeps a stored light theme even if the system prefers dark', () => {
      expect(resolveInitialTheme('light', true)).toBe('light')
    })

    it('keeps a stored dark theme even if the system prefers light', () => {
      expect(resolveInitialTheme('dark', false)).toBe('dark')
    })

    it('falls back to the system preference when nothing is stored', () => {
      expect(resolveInitialTheme(null, true)).toBe('dark')
      expect(resolveInitialTheme(null, false)).toBe('light')
    })

    it('ignores an invalid stored theme', () => {
      expect(resolveInitialTheme('neon', true)).toBe('dark')
    })
  })

  describe('nextTheme', () => {
    it('switches light to dark', () => {
      expect(nextTheme('light')).toBe('dark')
    })

    it('switches dark to light', () => {
      expect(nextTheme('dark')).toBe('light')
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

  describe('getCurrentTheme', () => {
    it('reads the theme applied to the document', () => {
      applyTheme('dark')
      expect(getCurrentTheme()).toBe('dark')

      applyTheme('light')
      expect(getCurrentTheme()).toBe('light')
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
    it('prefers the stored theme over the system preference', () => {
      saveTheme('light')
      stubSystemPreference(true)

      expect(initTheme()).toBe('light')
      expect(document.documentElement.classList.contains('dark')).toBe(false)
    })

    it('uses the system preference when nothing is stored', () => {
      stubSystemPreference(true)

      expect(initTheme()).toBe('dark')
      expect(document.documentElement.classList.contains('dark')).toBe(true)
    })

    it('updates the page when the system changes and nothing is stored', () => {
      const listeners = stubSystemPreference(false)

      initTheme()
      expect(document.documentElement.classList.contains('dark')).toBe(false)

      listeners.forEach((listener) => listener({ matches: true }))

      expect(document.documentElement.classList.contains('dark')).toBe(true)
    })

    it('ignores system changes after the player chose a theme', () => {
      saveTheme('light')
      const listeners = stubSystemPreference(false)

      initTheme()
      listeners.forEach((listener) => listener({ matches: true }))

      expect(document.documentElement.classList.contains('dark')).toBe(false)
    })
  })
})

describe('theme persistence', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('stores and reads the dark theme', () => {
    saveTheme('dark')
    expect(getStoredTheme()).toBe('dark')
  })

  it('stores and reads the light theme', () => {
    saveTheme('light')
    expect(getStoredTheme()).toBe('light')
  })

  it('returns null when nothing is stored', () => {
    expect(getStoredTheme()).toBeNull()
  })

  it('ignores invalid stored values', () => {
    localStorage.setItem('nback_theme', 'neon')
    expect(getStoredTheme()).toBeNull()
  })

  it('does not store invalid themes', () => {
    saveTheme('neon')
    expect(localStorage.getItem('nback_theme')).toBeNull()
  })
})
