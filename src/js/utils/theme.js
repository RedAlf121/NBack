/**
 * Theme module.
 * Resolves the light/dark theme from the player's saved choice or, when
 * there is no saved choice, from the operating system preference.
 *
 * The theme is represented by a `data-theme` attribute and the `dark`
 * class on the root element, so both custom CSS and Tailwind can react
 * to it.
 */

import { getStoredTheme } from './storage.js'

export const THEME_LIGHT = 'light'
export const THEME_DARK = 'dark'

const DARK_QUERY = '(prefers-color-scheme: dark)'

/**
 * Check whether a value is a supported theme.
 * @param {unknown} theme
 * @returns {boolean}
 */
export function isValidTheme(theme) {
  return theme === THEME_LIGHT || theme === THEME_DARK
}

/**
 * Turn a system preference flag into a theme name.
 * @param {boolean} prefersDark
 * @returns {'light'|'dark'}
 */
export function resolveSystemTheme(prefersDark) {
  return prefersDark ? THEME_DARK : THEME_LIGHT
}

/**
 * Resolve the theme to use at startup.
 * A saved choice always wins over the system preference.
 * @param {string|null} storedTheme
 * @param {boolean} systemPrefersDark
 * @returns {'light'|'dark'}
 */
export function resolveInitialTheme(storedTheme, systemPrefersDark) {
  if (isValidTheme(storedTheme)) return storedTheme
  return resolveSystemTheme(systemPrefersDark)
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
 * Read the theme preferred by the operating system.
 * @returns {'light'|'dark'}
 */
export function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return THEME_LIGHT
  }

  return resolveSystemTheme(window.matchMedia(DARK_QUERY).matches)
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
 * Apply the initial theme and keep following the system while the player
 * has not chosen a theme manually.
 * @returns {'light'|'dark'} The applied theme.
 */
export function initTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return applyTheme(resolveInitialTheme(getStoredTheme(), false))
  }

  const mediaQuery = window.matchMedia(DARK_QUERY)
  const theme = applyTheme(resolveInitialTheme(getStoredTheme(), mediaQuery.matches))

  const onChange = (event) => {
    // A manual choice wins over later system changes.
    if (getStoredTheme()) return
    applyTheme(resolveSystemTheme(event.matches))
  }

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', onChange)
  } else if (typeof mediaQuery.addListener === 'function') {
    // Safari < 14
    mediaQuery.addListener(onChange)
  }

  return theme
}
