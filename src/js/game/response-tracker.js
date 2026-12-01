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
}
