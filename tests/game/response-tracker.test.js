import { describe, it, expect } from 'vitest'
import { ResponseTracker } from '../../src/js/game/response-tracker.js'

describe('ResponseTracker', () => {
  it('initializes all counters to zero', () => {
    const tracker = new ResponseTracker()
    const stats = tracker.getStats()
    expect(stats.hits).toBe(0)
    expect(stats.misses).toBe(0)
    expect(stats.falseAlarms).toBe(0)
    expect(stats.correctRejections).toBe(0)
  })

  it('records a hit when marking on a real match', () => {
    const tracker = new ResponseTracker()
    tracker.recordResponse(2, true) // index 2, isMatch = true
    const stats = tracker.getStats()
    expect(stats.hits).toBe(1)
    expect(stats.falseAlarms).toBe(0)
  })

  it('records a false alarm when marking on a non-match', () => {
    const tracker = new ResponseTracker()
    tracker.recordResponse(3, false) // index 3, isMatch = false
    const stats = tracker.getStats()
    expect(stats.falseAlarms).toBe(1)
    expect(stats.hits).toBe(0)
  })

  it('records a miss when advancing without response on a real match', () => {
    const tracker = new ResponseTracker()
    tracker.advanceWithoutResponse(2, true) // index 2 was a match, no response
    const stats = tracker.getStats()
    expect(stats.misses).toBe(1)
    expect(stats.correctRejections).toBe(0)
  })

  it('records correct rejection when advancing without response on a non-match', () => {
    const tracker = new ResponseTracker()
    tracker.advanceWithoutResponse(3, false) // index 3 was not a match, no response
    const stats = tracker.getStats()
    expect(stats.correctRejections).toBe(1)
    expect(stats.misses).toBe(0)
  })

  it('counts multiple responses correctly', () => {
    const tracker = new ResponseTracker()
    tracker.recordResponse(2, true)   // hit
    tracker.recordResponse(3, false)  // false alarm
    tracker.recordResponse(4, true)   // hit
    tracker.advanceWithoutResponse(5, true) // miss
    tracker.advanceWithoutResponse(6, false) // correct rejection

    const stats = tracker.getStats()
    expect(stats.hits).toBe(2)
    expect(stats.falseAlarms).toBe(1)
    expect(stats.misses).toBe(1)
    expect(stats.correctRejections).toBe(1)
  })

  it('handles first N positions as false alarm when marked', () => {
    const tracker = new ResponseTracker()
    tracker.recordResponse(0, false) // index 0, no match possible
    tracker.recordResponse(1, false) // index 1, no match possible
    const stats = tracker.getStats()
    expect(stats.falseAlarms).toBe(2)
    expect(stats.hits).toBe(0)
  })

  describe('getAccuracy', () => {
    it('returns zero for both accuracies on an empty tracker', () => {
      const tracker = new ResponseTracker()
      expect(tracker.getAccuracy()).toEqual({ global: 0, detection: 0 })
    })

    it('computes global and detection accuracy from all outcomes', () => {
      const tracker = new ResponseTracker()
      tracker.recordResponse(2, true) // hit
      tracker.recordResponse(3, true) // hit
      tracker.recordResponse(4, false) // false alarm
      tracker.advanceWithoutResponse(5, true) // miss
      tracker.advanceWithoutResponse(6, false) // correct rejection
      tracker.advanceWithoutResponse(7, false) // correct rejection

      const accuracy = tracker.getAccuracy()
      // global = (hits + correctRejections) / total = (2 + 2) / 6
      expect(accuracy.global).toBeCloseTo(4 / 6)
      // detection = hits / (hits + misses) = 2 / 3
      expect(accuracy.detection).toBeCloseTo(2 / 3)
    })

    it('returns detection 0 when there were no real matches faced', () => {
      const tracker = new ResponseTracker()
      tracker.recordResponse(3, false) // false alarm
      tracker.advanceWithoutResponse(4, false) // correct rejection

      const accuracy = tracker.getAccuracy()
      expect(accuracy.detection).toBe(0)
      // global = (0 + 1) / 2
      expect(accuracy.global).toBeCloseTo(0.5)
    })

    it('returns perfect accuracies when every response was correct', () => {
      const tracker = new ResponseTracker()
      tracker.recordResponse(2, true) // hit
      tracker.advanceWithoutResponse(3, false) // correct rejection

      const accuracy = tracker.getAccuracy()
      expect(accuracy.global).toBe(1)
      expect(accuracy.detection).toBe(1)
    })

    it('returns detection 0 when every real match was missed', () => {
      const tracker = new ResponseTracker()
      tracker.advanceWithoutResponse(2, true) // miss
      tracker.advanceWithoutResponse(3, true) // miss

      const accuracy = tracker.getAccuracy()
      expect(accuracy.detection).toBe(0)
      expect(accuracy.global).toBe(0)
    })
  })
})
