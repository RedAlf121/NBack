/**
 * Tutorial sequence component.
 * Renders a visual array of stimuli with a pointer and comparison highlighting.
 */
export class TutorialSequence {
  /**
   * @param {HTMLElement} container - DOM container for the sequence
   * @param {string[]} sequence - Array of stimuli (colors)
   * @param {number} n - N-back value
   */
  constructor(container, sequence, n) {
    this.container = container
    this.sequence = sequence
    this.n = n
    this.currentIndex = 0
  }

  /**
   * Renders the complete sequence with current pointer and comparison highlighting.
   */
  render() {
    this.container.innerHTML = ''
    const arrayEl = document.createElement('div')
    arrayEl.className = 'tutorial-array'

    this.sequence.forEach((color, index) => {
      const cell = document.createElement('div')
      cell.className = 'tutorial-cell'
      cell.style.backgroundColor = color

      if (index === this.currentIndex) {
        cell.classList.add('current')
      }

      // Highlight N-2 back if applicable
      if (index === this.currentIndex - this.n) {
        cell.classList.add('compare')
      }

      arrayEl.appendChild(cell)
    })

    this.container.appendChild(arrayEl)
  }

  /**
   * Advances the pointer to the next stimulus.
   * @returns {number} The new currentIndex
   */
  advance() {
    if (this.currentIndex < this.sequence.length - 1) {
      this.currentIndex++
      this.render()
    }
    return this.currentIndex
  }

  /**
   * Checks if the current stimulus matches the one N positions back.
   * @returns {boolean}
   */
  isMatch() {
    if (this.currentIndex >= this.n) {
      return this.sequence[this.currentIndex] === this.sequence[this.currentIndex - this.n]
    }
    return false
  }

  /**
   * Moves the pointer to a specific index.
   * @param {number} index
   */
  moveTo(index) {
    this.currentIndex = index
    this.render()
  }
}
