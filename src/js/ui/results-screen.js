/**
 * Results screen module.
 * Shows the end-of-game dashboard: accuracy rings, hits, misses and
 * the sequence length.
 */

import { summarizeResults } from '../game/results-summary.js'
import { renderProgressRing } from './results-rings.js'

const SCREEN_ID = 'results-screen'
const HITS_ID = 'results-hits'
const MISSES_ID = 'results-misses'
const GLOBAL_ID = 'results-global'
const DETECTION_ID = 'results-detection'
const GLOBAL_RING_ID = 'ring-global'
const DETECTION_RING_ID = 'ring-detection'
const SEQUENCE_LENGTH_ID = 'results-sequence-length'
const PLAY_AGAIN_ID = 'play-again-button'

const RING_COLORS = {
  global: '#2563EB', // blue-600
  detection: '#9333EA', // purple-600
}

let isInitialized = false

/**
 * Shows the results dashboard with the final stats.
 * @param {{ hits: number, misses: number }} stats
 * @param {{ global: number, detection: number }} accuracy
 * @param {number} sequenceLength
 */
export function showResults(stats, accuracy, sequenceLength) {
  const screen = document.getElementById(SCREEN_ID)
  if (!screen) return

  const summary = summarizeResults(stats, accuracy, sequenceLength)

  setText(HITS_ID, summary.hits)
  setText(MISSES_ID, summary.misses)
  setText(SEQUENCE_LENGTH_ID, summary.sequenceLength)
  setText(GLOBAL_ID, summary.global.percent + '%')
  setText(DETECTION_ID, summary.detection.percent + '%')

  renderProgressRing(
    document.getElementById(GLOBAL_RING_ID),
    summary.global.fraction,
    RING_COLORS.global,
    'ring-global',
  )
  renderProgressRing(
    document.getElementById(DETECTION_RING_ID),
    summary.detection.fraction,
    RING_COLORS.detection,
    'ring-detection',
  )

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
