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
})
