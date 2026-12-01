import { beforeEach, describe, expect, it } from 'vitest'
import { applyTheme } from '../../src/js/utils/theme.js'
import { initThemeToggle } from '../../src/js/ui/theme-toggle.js'

function renderToggle() {
  document.body.innerHTML = '<button data-theme-toggle>🌙</button>'
  return document.querySelector('[data-theme-toggle]')
}

describe('theme toggle', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.style.colorScheme = ''
  })

  it('switches from light to dark and persists the choice', () => {
    applyTheme('light')
    const button = renderToggle()
    initThemeToggle()

    button.click()

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('nback_theme')).toBe('dark')
  })

  it('switches from dark to light and persists the choice', () => {
    applyTheme('dark')
    const button = renderToggle()
    initThemeToggle()

    button.click()

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('nback_theme')).toBe('light')
  })

  it('shows a sun icon while dark mode is active', () => {
    applyTheme('dark')
    const button = renderToggle()
    initThemeToggle()

    expect(button.textContent).toBe('☀️')
  })

  it('shows a moon icon while light mode is active', () => {
    applyTheme('light')
    const button = renderToggle()
    initThemeToggle()

    expect(button.textContent).toBe('🌙')
  })
})
