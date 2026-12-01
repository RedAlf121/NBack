/**
 * Match button module.
 * Renders a button for marking matches, with keyboard shortcut support.
 */

const BUTTON_ID = 'match-button'

// Prevent multiple event listener registrations
let isInitialized = false

/**
 * Initializes the match button with a callback.
 * @param {Function} onMatch - Called when the player presses match
 */
export function initMatchButton(onMatch) {
  if (isInitialized) return

  const button = document.getElementById(BUTTON_ID)
  if (!button) return

  // Click handler
  button.addEventListener('click', () => {
    flashButton()
    onMatch()
  })

  // Keyboard shortcut: spacebar
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault()
      flashButton()
      onMatch()
    }
  })

  isInitialized = true
}

/**
 * Hides the match button (keeps its space reserved).
 */
export function hideMatchButton() {
  const button = document.getElementById(BUTTON_ID)
  if (!button) return
  button.classList.add('invisible')
}

/**
 * Shows the match button again.
 */
export function showMatchButton() {
  const button = document.getElementById(BUTTON_ID)
  if (!button) return
  button.classList.remove('invisible')
}

/**
 * Visual flash feedback on the button.
 */
function flashButton() {
  const button = document.getElementById(BUTTON_ID)
  if (!button) return
  button.classList.add('match-flash')
  setTimeout(() => {
    button.classList.remove('match-flash')
  }, 200)
}
