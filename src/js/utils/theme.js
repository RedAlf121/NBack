/**
 * Theme module.
 * Follows the operating system's light/dark preference automatically.
 *
 * The theme is represented by a `data-theme` attribute and the `dark`
 * class on the root element, so both custom CSS and Tailwind can react
 * to it.
 */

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
 * Apply the system theme on page load and keep it in sync when the
 * operating system preference changes.
 * @returns {'light'|'dark'} The applied theme.
 */
export function initTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return applyTheme(THEME_LIGHT)
  }

  const mediaQuery = window.matchMedia(DARK_QUERY)
  const theme = applyTheme(resolveSystemTheme(mediaQuery.matches))

  const onChange = (event) => applyTheme(resolveSystemTheme(event.matches))

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', onChange)
  } else if (typeof mediaQuery.addListener === 'function') {
    // Safari < 14
    mediaQuery.addListener(onChange)
  }

  return theme
}
