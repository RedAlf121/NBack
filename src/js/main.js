import { generateSequence } from './game/sequence-generator.js'
import { GameEngine } from './game/game-engine.js'
import { ResponseTracker } from './game/response-tracker.js'
import { showStimulus } from './ui/stimulus-display.js'
import { initMatchButton, hideMatchButton, showMatchButton } from './ui/match-button.js'
import { showFeedback, hideFeedback } from './ui/feedback-badge.js'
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

const PROGRESS_BAR_ID = 'progress-bar'
const PROGRESS_CONTAINER_ID = 'progress-container'

// State for timing
let timerId = null
let progressIntervalId = null
let markedCurrent = false
let progressStartTime = 0

function startProgressBar(durationMs) {
  const bar = document.getElementById(PROGRESS_BAR_ID)
  if (!bar) return

  if (progressIntervalId) clearInterval(progressIntervalId)

  progressStartTime = Date.now()
  bar.style.width = '100%'

  // The bar drains while the stimulus is on screen: it starts full and
  // shrinks towards its anchor until it reaches 0.
  progressIntervalId = setInterval(() => {
    const elapsed = Date.now() - progressStartTime
    const remaining = Math.max(1 - elapsed / durationMs, 0)
    bar.style.width = remaining * 100 + '%'

    if (remaining <= 0) {
      clearInterval(progressIntervalId)
      progressIntervalId = null
    }
  }, 50)
}

function resetProgressBar() {
  const bar = document.getElementById(PROGRESS_BAR_ID)
  if (!bar) return
  if (progressIntervalId) clearInterval(progressIntervalId)
  progressIntervalId = null
  bar.style.width = '100%'
}

// The bar only measures stimulus time, so it is hidden while the game waits
// for the next stimulus (e.g. during the post-response pause).
function showProgressBar() {
  const container = document.getElementById(PROGRESS_CONTAINER_ID)
  if (container) container.style.visibility = 'visible'
}

function hideProgressBar() {
  const container = document.getElementById(PROGRESS_CONTAINER_ID)
  if (container) container.style.visibility = 'hidden'
  resetProgressBar()
}

// Show first stimulus
showStimulus(engine.getState().currentStimulus)
updateScoreDisplay(0, 0)
showProgressBar()
startProgressBar(STIMULUS_INTERVAL_MS)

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
    hideProgressBar()
    hideMatchButton()
    hideFeedback()
    if (timerId) clearTimeout(timerId)
    return
  }

  // Advance
  engine.advance()
  const newState = engine.getState()
  showStimulus(newState.currentStimulus)
  markedCurrent = false

  // New stimulus: restore the action area and restart the bar
  hideFeedback()
  showMatchButton()
  showProgressBar()
  startProgressBar(STIMULUS_INTERVAL_MS)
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

  // Cancel the current timer and wait before the next stimulus.
  // Bar and button are hidden during the pause; only the result feedback
  // stays visible, so the pause never drives the progress bar.
  if (timerId) clearTimeout(timerId)
  hideProgressBar()
  hideMatchButton()
  showFeedback(state.isMatch ? 'hit' : 'falseAlarm')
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
