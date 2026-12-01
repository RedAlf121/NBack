/**
 * Game engine for N-Back. Tracks the current state of the game.
 */
export class GameEngine {
  /**
   * @param {string[]} sequence - Array of stimuli (colors)
   * @param {number} n - N-back value
   */
  constructor(sequence, n) {
    this.sequence = sequence
    this.n = n
    this.currentIndex = 0
    this.currentStimulus = sequence[0] ?? null
  }

  /**
   * Advances to the next stimulus in the sequence.
   * Clamps at the last stimulus if already at the end.
   */
  advance() {
    if (this.currentIndex < this.sequence.length - 1) {
      this.currentIndex++
      this.currentStimulus = this.sequence[this.currentIndex]
    }
  }

  /**
   * Whether the player is on the last stimulus of the sequence.
   * @returns {boolean}
   */
  isFinished() {
    return this.currentIndex >= this.sequence.length - 1
  }

  /**
   * @returns {{ currentIndex: number, currentStimulus: string, sequence: string[], isMatch: boolean }}
   */
  getState() {
    const isMatch =
      this.currentIndex >= this.n &&
      this.currentStimulus === this.sequence[this.currentIndex - this.n]

    return {
      currentIndex: this.currentIndex,
      currentStimulus: this.currentStimulus,
      sequence: this.sequence,
      isMatch,
    }
  }
}
