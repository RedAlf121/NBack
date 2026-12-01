/**
 * Results summary for the end-of-game dashboard.
 * Pure logic: turns raw stats and accuracy into presentation-ready values.
 */

/**
 * Clamps a fraction to the 0..1 range.
 * @param {number} fraction
 * @returns {number}
 */
function clampFraction(fraction) {
  if (Number.isNaN(fraction)) return 0
  return Math.min(Math.max(fraction, 0), 1)
}

/**
 * Formats a 0..1 fraction as a whole percentage number.
 * @param {number} fraction
 * @returns {number}
 */
function toPercent(fraction) {
  return Math.round(clampFraction(fraction) * 100)
}

/**
 * Builds the values shown on the results dashboard.
 * Each accuracy exposes the fraction for its progress ring and the
 * rounded percentage shown below it.
 * @param {{ hits: number, misses: number }} stats
 * @param {{ global: number, detection: number }} accuracy
 * @param {number} sequenceLength
 * @returns {{
 *   hits: number,
 *   misses: number,
 *   sequenceLength: number,
 *   global: { fraction: number, percent: number },
 *   detection: { fraction: number, percent: number }
 * }}
 */
export function summarizeResults(stats, accuracy, sequenceLength) {
  return {
    hits: stats.hits,
    misses: stats.misses,
    sequenceLength,
    global: {
      fraction: clampFraction(accuracy.global),
      percent: toPercent(accuracy.global),
    },
    detection: {
      fraction: clampFraction(accuracy.detection),
      percent: toPercent(accuracy.detection),
    },
  }
}
