import { describe, it, expect, beforeEach } from 'vitest'
import { TutorialSequence } from '../../src/js/ui/tutorial-sequence.js'

const COLORS = [
  '#0077BB', '#EE7733', '#0077BB', '#CCBB44',
  '#228833', '#EE7733', '#228833', '#A0522D'
]

describe('TutorialSequence', () => {
  let container
  let sequence

  beforeEach(() => {
    container = document.createElement('div')
    sequence = new TutorialSequence(container, COLORS, 2)
  })

  describe('render', () => {
    it('renders all cells for the sequence', () => {
      sequence.render()
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells.length).toBe(8)
    })

    it('renders cells with correct background colors', () => {
      sequence.render()
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[0].style.backgroundColor).toBe('rgb(0, 119, 187)')
      expect(cells[1].style.backgroundColor).toBe('rgb(238, 119, 51)')
    })

    it('marks the first cell as current initially', () => {
      sequence.render()
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[0].classList.contains('current')).toBe(true)
    })

    it('shows arrow above N-back cell when arrow is visible', () => {
      sequence.moveTo(2)
      sequence.setArrowVisible(true)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[2].classList.contains('current')).toBe(true)
      expect(cells[0].classList.contains('n-back-target')).toBe(false)
      expect(cells[0].querySelector('.comparison-arrow')).not.toBeNull()
    })

    it('does not show arrow when arrow is hidden', () => {
      sequence.moveTo(2)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[0].querySelector('.comparison-arrow')).toBeNull()
    })
  })

  describe('advance', () => {
    it('increments currentIndex', () => {
      sequence.render()
      expect(sequence.currentIndex).toBe(0)
      sequence.advance()
      expect(sequence.currentIndex).toBe(1)
    })

    it('updates the DOM after advancing', () => {
      sequence.render()
      sequence.advance()
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[1].classList.contains('current')).toBe(true)
      expect(cells[0].classList.contains('current')).toBe(false)
    })

    it('returns the new currentIndex', () => {
      sequence.render()
      const result = sequence.advance()
      expect(result).toBe(1)
    })

    it('does not advance beyond the last index', () => {
      sequence.moveTo(7)
      const result = sequence.advance()
      expect(result).toBe(7)
      expect(sequence.currentIndex).toBe(7)
    })
  })

  describe('isMatch', () => {
    it('returns false when currentIndex < N', () => {
      sequence.render()
      expect(sequence.isMatch()).toBe(false)
      sequence.advance()
      expect(sequence.isMatch()).toBe(false)
    })

    it('returns true at index 2 (COLORS[0] === COLORS[0])', () => {
      sequence.moveTo(2)
      expect(sequence.isMatch()).toBe(true)
    })

    it('returns false at index 3 (COLORS[3] !== COLORS[1])', () => {
      sequence.moveTo(3)
      expect(sequence.isMatch()).toBe(false)
    })

    it('returns true at index 6 (COLORS[3] === COLORS[3])', () => {
      sequence.moveTo(6)
      expect(sequence.isMatch()).toBe(true)
    })
  })

  describe('moveTo', () => {
    it('positions the pointer at the specified index', () => {
      sequence.render()
      sequence.moveTo(5)
      expect(sequence.currentIndex).toBe(5)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[5].classList.contains('current')).toBe(true)
    })

    it('hides arrow when moving to a new position', () => {
      sequence.moveTo(2)
      sequence.setArrowVisible(true)
      sequence.moveTo(3)
      expect(sequence.showArrow).toBe(false)
    })
  })

  describe('setArrowVisible', () => {
    it('shows arrow when set to true', () => {
      sequence.moveTo(2)
      sequence.setArrowVisible(true)
      expect(sequence.showArrow).toBe(true)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[2].classList.contains('with-arrow')).toBe(true)
    })

    it('hides arrow when set to false', () => {
      sequence.moveTo(2)
      sequence.setArrowVisible(true)
      sequence.setArrowVisible(false)
      expect(sequence.showArrow).toBe(false)
    })
  })

  describe('setHighlightBoth', () => {
    it('highlights both current and N-back cells without arrow', () => {
      sequence.moveTo(2)
      sequence.setHighlightBoth(true)
      expect(sequence.highlightBoth).toBe(true)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[2].classList.contains('current')).toBe(true)
      expect(cells[0].classList.contains('n-back-highlighted')).toBe(true)
      expect(cells[0].classList.contains('n-back-target')).toBe(false)
    })

    it('removes highlight when set to false', () => {
      sequence.moveTo(2)
      sequence.setHighlightBoth(true)
      sequence.setHighlightBoth(false)
      expect(sequence.highlightBoth).toBe(false)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[0].classList.contains('n-back-highlighted')).toBe(false)
    })
  })

  describe('state resets', () => {
    it('resets highlightBoth when advancing', () => {
      sequence.moveTo(2)
      sequence.setHighlightBoth(true)
      sequence.advance()
      expect(sequence.highlightBoth).toBe(false)
    })

    it('resets highlightBoth when moving to new position', () => {
      sequence.moveTo(2)
      sequence.setHighlightBoth(true)
      sequence.moveTo(3)
      expect(sequence.highlightBoth).toBe(false)
    })
  })
})
