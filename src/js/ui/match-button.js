/**
 * Match button module.
 * Renders a button for marking matches, with keyboard shortcut support.
 */

const BUTTON_ID = 'match-button'

/**
 * Initializes the match button with a callback.
 * @param {Function} onMatch - Called when the player presses match
 */
export function initMatchButton(onMatch) {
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
