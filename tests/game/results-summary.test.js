import { describe, it, expect } from 'vitest'
import { summarizeResults } from '../../src/js/game/results-summary.js'

describe('summarizeResults', () => {
  it('keeps the counts and sequence length', () => {
    const summary = summarizeResults(
      { hits: 7, misses: 3 },
      { global: 0.5, detection: 0.7 },
      30,
    )

    expect(summary.hits).toBe(7)
    expect(summary.misses).toBe(3)
    expect(summary.sequenceLength).toBe(30)
  })

  it('exposes both a fraction for the rings and a rounded percentage', () => {
    const summary = summarizeResults(
      { hits: 2, misses: 1 },
      { global: 2 / 3, detection: 1 / 3 },
      30,
    )

    expect(summary.global.fraction).toBeCloseTo(2 / 3)
    expect(summary.global.percent).toBe(67)
    expect(summary.detection.fraction).toBeCloseTo(1 / 3)
    expect(summary.detection.percent).toBe(33)
  })

  it('clamps fractions outside 0..1 for drawing and percentages', () => {
    const summary = summarizeResults(
      { hits: 0, misses: 0 },
      { global: 1.5, detection: -0.2 },
      30,
    )

    expect(summary.global.fraction).toBe(1)
    expect(summary.global.percent).toBe(100)
    expect(summary.detection.fraction).toBe(0)
    expect(summary.detection.percent).toBe(0)
  })

  it('returns 0% when there is no accuracy yet', () => {
    const summary = summarizeResults(
      { hits: 0, misses: 0 },
      { global: 0, detection: 0 },
      0,
    )

    expect(summary.global.percent).toBe(0)
    expect(summary.detection.percent).toBe(0)
    expect(summary.global.fraction).toBe(0)
    expect(summary.detection.fraction).toBe(0)
  })
})
