/**
 * Generates a sequence of colors for the N-Back game.
 *
 * @param {number} length - Total number of stimuli to generate
 * @param {number} n - N-back value (compare with n steps ago)
 * @param {number} matchProbability - Probability (0-1) of a match at each position from n onward
 * @param {string[]} colors - Array of available colors (hex values)
 * @returns {string[]} Array of color hex values
 */
export function generateSequence(length, n, matchProbability, colors) {
  if (!colors || colors.length === 0) {
    throw new Error('Colors palette must not be empty')
  }

  const sequence = []

  for (let i = 0; i < length; i++) {
    if (i < n) {
      // First n stimuli are random (no comparison possible)
      sequence.push(colors[Math.floor(Math.random() * colors.length)])
    } else {
      const isMatch = Math.random() < matchProbability
      if (isMatch) {
        sequence.push(sequence[i - n])
      } else {
        // Choose a color different from the one n steps ago
        let color
        do {
          color = colors[Math.floor(Math.random() * colors.length)]
        } while (color === sequence[i - n] && colors.length > 1)
        sequence.push(color)
      }
    }
  }

  return sequence
}
