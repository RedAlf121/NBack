/**
 * Stimulus display module.
 * Receives a color (hex) and renders it in the DOM.
 */

const DISPLAY_ID = 'stimulus-display'

/**
 * @param {string} color - Hex color value (e.g. "#FF5733")
 */
export function showStimulus(color) {
  const el = document.getElementById(DISPLAY_ID)
  if (!el) return

  // Fade out, then fade in with new color
  el.classList.add('stimulus-transitioning')
  el.style.opacity = '0'

  setTimeout(() => {
    el.style.backgroundColor = color
    el.style.opacity = '1'
    el.classList.remove('stimulus-transitioning')
  }, 150)
}

/**
 * Clears the stimulus display.
 */
export function clearStimulus() {
  const el = document.getElementById(DISPLAY_ID)
  if (!el) return
  el.style.opacity = '0'
  setTimeout(() => {
    el.style.backgroundColor = 'transparent'
    el.style.opacity = '1'
  }, 150)
}
