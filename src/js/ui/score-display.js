/**
 * Score display module.
 * Shows temporary counters during gameplay.
 */

const HITS_ID = 'score-hits'
const MISSES_ID = 'score-misses'

/**
 * Updates the score display with current stats.
 * @param {number} hits
 * @param {number} misses
 */
export function updateScoreDisplay(hits, misses) {
  const hitsEl = document.getElementById(HITS_ID)
  const missesEl = document.getElementById(MISSES_ID)
  if (hitsEl) hitsEl.textContent = hits
  if (missesEl) missesEl.textContent = misses
}

/**
 * Resets the score display to zero.
 */
export function resetScoreDisplay() {
  updateScoreDisplay(0, 0)
}
