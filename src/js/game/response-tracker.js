/**
 * Response tracker for N-Back game.
 * Records and classifies player responses.
 */
export class ResponseTracker {
  constructor() {
    this.hits = 0
    this.misses = 0
    this.falseAlarms = 0
    this.correctRejections = 0
  }

  /**
   * Records a player response (marking a match).
   * @param {number} currentIndex - The index where the player marked
   * @param {boolean} isMatch - Whether the current stimulus was a real match
   */
  recordResponse(currentIndex, isMatch) {
    if (isMatch) {
      this.hits++
    } else {
      this.falseAlarms++
    }
  }

  /**
   * Records when the game advances without a player response.
   * @param {number} previousIndex - The index that was just passed
   * @param {boolean} wasMatch - Whether that stimulus was a real match
   */
  advanceWithoutResponse(previousIndex, wasMatch) {
    if (wasMatch) {
      this.misses++
    } else {
      this.correctRejections++
    }
  }

  /**
   * @returns {{ hits: number, misses: number, falseAlarms: number, correctRejections: number }}
   */
  getStats() {
    return {
      hits: this.hits,
      misses: this.misses,
      falseAlarms: this.falseAlarms,
      correctRejections: this.correctRejections,
    }
  }

  /**
   * Computes the player's accuracy as fractions between 0 and 1.
   * - global: (hits + correctRejections) / every classified stimulus
   * - detection: hits / (hits + misses), i.e. how well real matches were found
   * @returns {{ global: number, detection: number }}
   */
  getAccuracy() {
    const stats = this.getStats()
    const total =
      stats.hits + stats.misses + stats.falseAlarms + stats.correctRejections

    if (total === 0) {
      return { global: 0, detection: 0 }
    }

    const global = (stats.hits + stats.correctRejections) / total
    const facedMatches = stats.hits + stats.misses
    const detection = facedMatches === 0 ? 0 : stats.hits / facedMatches

    return { global, detection }
  }
}
