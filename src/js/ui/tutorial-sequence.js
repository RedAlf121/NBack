/**
 * Tutorial sequence component.
 * Renders a visual array of stimuli with a pointer and arrow indicating comparison.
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
    this.showArrow = false
    this.highlightBoth = false
  }

  /**
   * Renders the complete sequence with current pointer highlighted.
   * Optionally shows an arrow pointing to N-back position or highlights both cells.
   */
  render() {
    this.container.innerHTML = ''
    const arrayEl = document.createElement('div')
    arrayEl.className = 'tutorial-array'

    this.sequence.forEach((color, index) => {
      const cell = document.createElement('div')
      cell.className = 'tutorial-cell'
      cell.style.backgroundColor = color

      // Highlight current stimulus with stronger glow
      if (index === this.currentIndex) {
        cell.classList.add('current')
        
        // Show arrow pointing to N-back if enabled
        if (this.showArrow && this.currentIndex >= this.n) {
          cell.classList.add('with-arrow')
          
          // Create arrow element
          const arrow = document.createElement('div')
          arrow.className = 'comparison-arrow'
          arrow.textContent = '↓'
          
          // Position arrow above the N-back cell (without highlighting it)
          const nBackIndex = this.currentIndex - this.n
          const nBackCell = arrayEl.children[nBackIndex]
          if (nBackCell) {
            nBackCell.style.position = 'relative'
            nBackCell.appendChild(arrow)
          }
        }
        
        // Highlight both current and N-back without arrow (for match feedback)
        if (this.highlightBoth && this.currentIndex >= this.n) {
          const nBackIndex = this.currentIndex - this.n
          const nBackCell = arrayEl.children[nBackIndex]
          if (nBackCell) {
            nBackCell.classList.add('n-back-highlighted')
          }
        }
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
      this.showArrow = false
      this.highlightBoth = false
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
    this.showArrow = false
    this.highlightBoth = false
    this.render()
  }

  /**
   * Shows or hides the comparison arrow.
   * @param {boolean} show
   */
  setArrowVisible(show) {
    this.showArrow = show
    this.render()
  }

  /**
   * Highlights both current and N-back cells without arrow.
   * @param {boolean} highlight
   */
  setHighlightBoth(highlight) {
    this.highlightBoth = highlight
    this.render()
  }
}
