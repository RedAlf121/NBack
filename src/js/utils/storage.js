/**
 * Storage module for persisting game data in localStorage.
 */

const STORAGE_KEY_TUTORIAL_SEEN = 'nback_tutorial_seen'
const STORAGE_KEY_N_VALUE = 'nback_n_value'

/**
 * Check if the user has seen the tutorial.
 * @returns {boolean}
 */
export function hasSeenTutorial() {
  return localStorage.getItem(STORAGE_KEY_TUTORIAL_SEEN) === 'true'
}

/**
 * Mark the tutorial as seen.
 */
export function markTutorialAsSeen() {
  localStorage.setItem(STORAGE_KEY_TUTORIAL_SEEN, 'true')
}

/**
 * Get the stored N value.
 * @returns {number}
 */
export function getNValue() {
  const stored = localStorage.getItem(STORAGE_KEY_N_VALUE)
  return stored ? parseInt(stored, 10) : 2
}

/**
 * Save the N value.
 * @param {number} n - The N value to save (1-9)
 */
export function saveNValue(n) {
  if (n >= 1 && n <= 9) {
    localStorage.setItem(STORAGE_KEY_N_VALUE, n.toString())
  }
}
