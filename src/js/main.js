import { generateSequence } from './game/sequence-generator.js'
import { GameEngine } from './game/game-engine.js'
import { ResponseTracker } from './game/response-tracker.js'
import { showStimulus } from './ui/stimulus-display.js'
import { initMatchButton } from './ui/match-button.js'
import { updateScoreDisplay } from './ui/score-display.js'

const N = 2
const MATCH_PROBABILITY = 0.4
const SEQUENCE_LENGTH = 30
const STIMULUS_INTERVAL_MS = 3000
const POST_RESPONSE_PAUSE_MS = 1500

const COLORS = [
  '#0077BB', // azul
  '#EE7733', // naranja
  '#CCBB44', // amarillo
  '#228833', // verde
  '#A0522D', // marrón
  '#882255', // púrpura oscuro
]

// Generate the sequence
const sequence = generateSequence(SEQUENCE_LENGTH, N, MATCH_PROBABILITY, COLORS)

// Initialize game engine and response tracker
const engine = new GameEngine(sequence, N)
const tracker = new ResponseTracker()

// State for timing
let timerId = null
let markedCurrent = false

// Show first stimulus
showStimulus(engine.getState().currentStimulus)
updateScoreDisplay(0, 0)

// Function to advance to next stimulus
function advanceToNext() {
  const currentState = engine.getState()

  // Check if current stimulus was a match the player did not mark
  if (currentState.currentIndex > 0 && !markedCurrent) {
    const currentIndex = currentState.currentIndex
    const wasMatch = currentIndex >= N && sequence[currentIndex] === sequence[currentIndex - N]
    tracker.advanceWithoutResponse(currentIndex, wasMatch)
    const stats = tracker.getStats()
    updateScoreDisplay(stats.hits, stats.misses + stats.falseAlarms)
  }

  // Check if game is finished
  if (currentState.currentIndex >= sequence.length - 1) {
    if (timerId) clearTimeout(timerId)
    return
  }

  // Advance
  engine.advance()
  const newState = engine.getState()
  showStimulus(newState.currentStimulus)
  markedCurrent = false

  // Schedule next advance
  timerId = setTimeout(advanceToNext, STIMULUS_INTERVAL_MS)
}

// Match press handler
function onMatchPress() {
  if (markedCurrent) return // Already marked this stimulus

  const state = engine.getState()
  markedCurrent = true

  // Record response
  tracker.recordResponse(state.currentIndex, state.isMatch)
  const stats = tracker.getStats()
  updateScoreDisplay(stats.hits, stats.misses + stats.falseAlarms)

  // Cancel current timer and schedule advance after pause
  if (timerId) clearTimeout(timerId)
  timerId = setTimeout(advanceToNext, POST_RESPONSE_PAUSE_MS)
}

// Initialize match button
initMatchButton(onMatchPress)

// Guard against a second module evaluation (HMR) starting an extra timer
if (!window.nbackInitialized) {
  window.nbackInitialized = true
  timerId = setTimeout(advanceToNext, STIMULUS_INTERVAL_MS)
}

export { sequence, engine, tracker }
