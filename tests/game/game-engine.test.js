import { describe, it, expect } from 'vitest'
import { GameEngine } from '../../src/js/game/game-engine.js'

const COLORS = ['#0077BB', '#EE7733', '#CCBB44', '#009988', '#AA4499', '#BBBBBB']

function makeSequence() {
  return [COLORS[0], COLORS[1], COLORS[0], COLORS[2], COLORS[1], COLORS[3]]
}

describe('GameEngine', () => {
  it('initializes with currentIndex = 0 and first stimulus', () => {
    const seq = makeSequence()
    const engine = new GameEngine(seq, 2)
    const state = engine.getState()
    expect(state.currentIndex).toBe(0)
    expect(state.currentStimulus).toBe(seq[0])
    expect(state.sequence).toBe(seq)
  })

  it('isMatch is false for first N stimuli', () => {
    const seq = makeSequence()
    const engine = new GameEngine(seq, 2)
    expect(engine.getState().isMatch).toBe(false)
    engine.advance()
    expect(engine.getState().isMatch).toBe(false)
  })

  it('isMatch is true when current stimulus equals stimulus N steps ago', () => {
    const seq = makeSequence() // index 2 = COLORS[0] === index 0
    const engine = new GameEngine(seq, 2)
    engine.advance() // index 1
    engine.advance() // index 2
    expect(engine.getState().isMatch).toBe(true)
  })

  it('isMatch is false when current stimulus differs from stimulus N steps ago', () => {
    const seq = makeSequence() // index 3 = COLORS[2] !== index 1 COLORS[1]
    const engine = new GameEngine(seq, 2)
    engine.advance()
    engine.advance()
    engine.advance() // index 3
    expect(engine.getState().isMatch).toBe(false)
  })

  it('advance increments currentIndex and updates currentStimulus', () => {
    const seq = makeSequence()
    const engine = new GameEngine(seq, 2)
    engine.advance()
    const state = engine.getState()
    expect(state.currentIndex).toBe(1)
    expect(state.currentStimulus).toBe(seq[1])
  })

  it('handles end of sequence gracefully', () => {
    const seq = [COLORS[0], COLORS[1]]
    const engine = new GameEngine(seq, 2)
    engine.advance() // index 1
    engine.advance() // should not throw
    const state = engine.getState()
    expect(state.currentIndex).toBe(1) // clamped at last
  })

  it('exposes n value', () => {
    const seq = makeSequence()
    const engine = new GameEngine(seq, 2)
    expect(engine.n).toBe(2)
  })

  describe('isFinished', () => {
    it('returns false while there are stimuli left', () => {
      const seq = makeSequence() // length 6
      const engine = new GameEngine(seq, 2)
      expect(engine.isFinished()).toBe(false)

      engine.advance()
      engine.advance()
      engine.advance()
      engine.advance() // index 4, last is 5
      expect(engine.isFinished()).toBe(false)
    })

    it('returns true when on the last stimulus', () => {
      const seq = makeSequence() // length 6
      const engine = new GameEngine(seq, 2)
      for (let i = 0; i < seq.length - 1; i++) engine.advance() // index 5
      expect(engine.getState().currentIndex).toBe(5)
      expect(engine.isFinished()).toBe(true)
    })

    it('returns true for a single-stimulus sequence', () => {
      const engine = new GameEngine([COLORS[0]], 2)
      expect(engine.isFinished()).toBe(true)
    })
  })
})
