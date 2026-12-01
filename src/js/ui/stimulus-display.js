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
  el.style.backgroundColor = color
}

/**
 * Clears the stimulus display.
 */
export function clearStimulus() {
  const el = document.getElementById(DISPLAY_ID)
  if (!el) return
  el.style.backgroundColor = 'transparent'
}
