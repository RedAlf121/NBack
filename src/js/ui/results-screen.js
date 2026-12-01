/**
 * Results screen module.
 * Shows the end-of-game dashboard with hits, misses and accuracies.
 */

const SCREEN_ID = 'results-screen'
const HITS_ID = 'results-hits'
const MISSES_ID = 'results-misses'
const GLOBAL_ID = 'results-global'
const DETECTION_ID = 'results-detection'
const PLAY_AGAIN_ID = 'play-again-button'

let isInitialized = false

/**
 * Formats a 0..1 fraction as a whole percentage.
 * @param {number} fraction
 * @returns {string}
 */
function formatPercent(fraction) {
  return Math.round(fraction * 100) + '%'
}

/**
 * Shows the results dashboard with the final stats.
 * @param {{ hits: number, misses: number }} stats
 * @param {{ global: number, detection: number }} accuracy
 */
export function showResults(stats, accuracy) {
  const screen = document.getElementById(SCREEN_ID)
  if (!screen) return

  setText(HITS_ID, stats.hits)
  setText(MISSES_ID, stats.misses)
  setText(GLOBAL_ID, formatPercent(accuracy.global))
  setText(DETECTION_ID, formatPercent(accuracy.detection))

  screen.classList.remove('hidden')
  screen.classList.remove('results-enter')
  // Restart the entrance animation even if it was shown before.
  void screen.offsetWidth
  screen.classList.add('results-enter')
}

/**
 * Hides the results dashboard.
 */
export function hideResults() {
  const screen = document.getElementById(SCREEN_ID)
  if (!screen) return
  screen.classList.add('hidden')
}

/**
 * Initializes the "play again" button with a callback.
 * @param {Function} onPlayAgain
 */
export function initPlayAgain(onPlayAgain) {
  if (isInitialized) return

  const button = document.getElementById(PLAY_AGAIN_ID)
  if (!button) return

  button.addEventListener('click', () => onPlayAgain())

  isInitialized = true
}

function setText(id, value) {
  const el = document.getElementById(id)
  if (el) el.textContent = value
}
