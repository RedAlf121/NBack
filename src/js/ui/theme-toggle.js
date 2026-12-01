/**
 * Theme toggle module.
 * Wires every `[data-theme-toggle]` button to switch the colour theme.
 */

import { getCurrentTheme, nextTheme, applyTheme } from '../utils/theme.js'
import { saveTheme } from '../utils/storage.js'

const TOGGLE_SELECTOR = '[data-theme-toggle]'

/**
 * Initialise all theme toggle buttons on the page.
 */
export function initThemeToggle() {
  const buttons = document.querySelectorAll(TOGGLE_SELECTOR)
  if (buttons.length === 0) return

  buttons.forEach((button) => {
    updateButton(button)

    button.addEventListener('click', () => {
      const theme = nextTheme(getCurrentTheme())

      applyTheme(theme)
      saveTheme(theme)
      buttons.forEach(updateButton)
    })
  })
}

/**
 * Update a toggle button icon and accessible label for the active theme.
 * @param {HTMLButtonElement} button
 */
function updateButton(button) {
  const isDark = getCurrentTheme() === 'dark'

  button.textContent = isDark ? '☀️' : '🌙'
  button.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')
  button.setAttribute('title', isDark ? 'Modo claro' : 'Modo oscuro')
}
