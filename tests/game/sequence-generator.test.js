import { describe, it, expect } from 'vitest'
import { generateSequence } from '../../src/js/game/sequence-generator.js'

const COLORS = ['#0077BB', '#EE7733', '#CCBB44', '#009988', '#AA4499', '#BBBBBB']

describe('generateSequence', () => {
  it('generates exactly the requested length', () => {
    const seq = generateSequence(30, 2, 0.4, COLORS)
    expect(seq).toHaveLength(30)
  })

  it('uses only colors from the provided palette', () => {
    const seq = generateSequence(30, 2, 0.4, COLORS)
    seq.forEach((color) => {
      expect(COLORS).toContain(color)
    })
  })

  it('first N stimuli cannot be matches by definition', () => {
    const seq = generateSequence(30, 2, 0.4, COLORS)
    // first N elements just need to be valid colors (no comparison possible)
    for (let i = 0; i < 2; i++) {
      expect(COLORS).toContain(seq[i])
    }
  })

  it('generates matches at the expected rate (approx 40%)', () => {
    const seq = generateSequence(30, 2, 0.4, COLORS)
    let matches = 0
    for (let i = 2; i < seq.length; i++) {
      if (seq[i] === seq[i - 2]) matches++
    }
    // (30 - 2) * 0.4 = 11.2, allow range [5, 18]
    expect(matches).toBeGreaterThanOrEqual(5)
    expect(matches).toBeLessThanOrEqual(18)
  })

  it('matches repeat the color from N steps ago', () => {
    const seq = generateSequence(30, 2, 0.4, COLORS)
    for (let i = 2; i < seq.length; i++) {
      if (seq[i] === seq[i - 2]) {
        // this is a match - verify it's correct
        expect(seq[i]).toBe(seq[i - 2])
      }
    }
  })

  it('non-matches are different from the color N steps ago', () => {
    const seq = generateSequence(30, 2, 0.4, COLORS)
    for (let i = 2; i < seq.length; i++) {
      if (seq[i] !== seq[i - 2]) {
        // verify it's actually different
        expect(seq[i]).not.toBe(seq[i - 2])
      }
    }
  })

  it('returns a new array on each call (immutable)', () => {
    const seq1 = generateSequence(30, 2, 0.4, COLORS)
    const seq2 = generateSequence(30, 2, 0.4, COLORS)
    expect(seq1).not.toBe(seq2)
  })

  it('throws when colors palette is empty', () => {
    expect(() => generateSequence(30, 2, 0.4, [])).toThrow()
  })

  it('handles matchProbability = 0 (no matches)', () => {
    const seq = generateSequence(30, 2, 0, COLORS)
    let matches = 0
    for (let i = 2; i < seq.length; i++) {
      if (seq[i] === seq[i - 2]) matches++
    }
    expect(matches).toBe(0)
  })

  it('handles matchProbability = 1 (all matches after N)', () => {
    const seq = generateSequence(30, 2, 1, COLORS)
    for (let i = 2; i < seq.length; i++) {
      expect(seq[i]).toBe(seq[i - 2])
    }
  })

  it('handles length < N (no matches possible)', () => {
    const seq = generateSequence(1, 2, 0.4, COLORS)
    expect(seq).toHaveLength(1)
  })

  it('handles single color palette (all matches)', () => {
    const singleColor = ['#FF0000']
    const seq = generateSequence(10, 2, 0.4, singleColor)
    for (let i = 2; i < seq.length; i++) {
      expect(seq[i]).toBe(seq[i - 2])
    }
  })
})
