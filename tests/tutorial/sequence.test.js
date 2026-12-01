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

    it('marks cell at N-2 as compare when current >= N', () => {
      sequence.moveTo(2)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[2].classList.contains('current')).toBe(true)
      expect(cells[0].classList.contains('compare')).toBe(true)
    })

    it('does not mark compare when current < N', () => {
      sequence.render()
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[0].classList.contains('compare')).toBe(false)
      expect(cells[1].classList.contains('compare')).toBe(false)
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

    it('updates compare highlighting correctly', () => {
      sequence.render()
      sequence.moveTo(6)
      const cells = container.querySelectorAll('.tutorial-cell')
      expect(cells[6].classList.contains('current')).toBe(true)
      expect(cells[4].classList.contains('compare')).toBe(true)
    })
  })
})
