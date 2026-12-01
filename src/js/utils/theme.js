/**
 * Theme module.
 * Resolves, applies and persists the light/dark colour theme.
 *
 * The theme is represented by a `data-theme` attribute and the `dark`
 * class on the root element, so both custom CSS and Tailwind can react
 * to it.
 */

import { getStoredTheme } from './storage.js'

export const THEME_LIGHT = 'light'
export const THEME_DARK = 'dark'

/**
 * Check whether a value is a supported theme.
 * @param {unknown} theme
 * @returns {boolean}
 */
export function isValidTheme(theme) {
  return theme === THEME_LIGHT || theme === THEME_DARK
}

/**
 * Resolve the theme to use at startup.
 * A stored preference always wins over the system preference.
 * @param {string|null} storedTheme
 * @param {boolean} systemPrefersDark
 * @returns {'light'|'dark'}
 */
export function resolveInitialTheme(storedTheme, systemPrefersDark) {
  if (isValidTheme(storedTheme)) return storedTheme
  return systemPrefersDark ? THEME_DARK : THEME_LIGHT
}

/**
 * Return the opposite theme.
 * @param {'light'|'dark'} currentTheme
 * @returns {'light'|'dark'}
 */
export function nextTheme(currentTheme) {
  return currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK
}

/**
 * Read the theme currently applied to the document.
 * @returns {'light'|'dark'}
 */
export function getCurrentTheme() {
  const root = document.documentElement
  const applied = root.getAttribute('data-theme')
  if (isValidTheme(applied)) return applied
  return root.classList.contains('dark') ? THEME_DARK : THEME_LIGHT
}

/**
 * Apply a theme to the document root.
 * @param {'light'|'dark'} theme
 * @param {HTMLElement} [root]
 * @returns {'light'|'dark'} The theme that was actually applied.
 */
export function applyTheme(theme, root = document.documentElement) {
  const resolved = isValidTheme(theme) ? theme : THEME_LIGHT

  root.classList.toggle('dark', resolved === THEME_DARK)
  root.setAttribute('data-theme', resolved)
  root.style.colorScheme = resolved

  return resolved
}

/**
 * Resolve and apply the theme on page load.
 * @returns {'light'|'dark'} The applied theme.
 */
export function initTheme() {
  const prefersDark =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches

  const theme = resolveInitialTheme(getStoredTheme(), prefersDark)
  applyTheme(theme)

  return theme
}
