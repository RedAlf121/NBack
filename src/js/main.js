import { generateSequence } from './game/sequence-generator.js'
import { GameEngine } from './game/game-engine.js'
import { ResponseTracker } from './game/response-tracker.js'
import { showStimulus } from './ui/stimulus-display.js'
import { initMatchButton, hideMatchButton, showMatchButton } from './ui/match-button.js'
import { showFeedback, hideFeedback } from './ui/feedback-badge.js'
import { updateScoreDisplay } from './ui/score-display.js'
import { showResults, hideResults, initPlayAgain } from './ui/results-screen.js'
import { hasSeenTutorial, markTutorialAsSeen, getNValue, saveNValue } from './utils/storage.js'
import { initTheme } from './utils/theme.js'
import { initThemeToggle } from './ui/theme-toggle.js'

// Game configuration (can be changed from main menu)
let N = getNValue()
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

const PROGRESS_BAR_ID = 'progress-bar'
const PROGRESS_CONTAINER_ID = 'progress-container'

// Game state (recreated on every game)
let sequence = []
let engine = null
let tracker = null

// Timing and interaction state
let timerId = null
let progressIntervalId = null
let markedCurrent = false
let progressStartTime = 0
let isGameActive = false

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

function clearTimers() {
  if (timerId) {
    clearTimeout(timerId)
    timerId = null
  }
  if (progressIntervalId) {
    clearInterval(progressIntervalId)
    progressIntervalId = null
  }
}

/**
 * Starts a fresh game: regenerates the sequence and resets all state.
 */
function startGame() {
  clearTimers()
  hideResults()

  sequence = generateSequence(SEQUENCE_LENGTH, N, MATCH_PROBABILITY, COLORS)
  engine = new GameEngine(sequence, N)
  tracker = new ResponseTracker()

  markedCurrent = false
  isGameActive = true

  updateScoreDisplay(0, 0)
  hideFeedback()
  showMatchButton()
  showStimulus(engine.getState().currentStimulus)
  showProgressBar()
  startProgressBar(STIMULUS_INTERVAL_MS)
  timerId = setTimeout(advanceToNext, STIMULUS_INTERVAL_MS)
}

/**
 * Ends the game and shows the results dashboard.
 */
function finishGame() {
  isGameActive = false
  clearTimers()
  hideProgressBar()
  hideMatchButton()
  hideFeedback()

  const stats = tracker.getStats()
  const accuracy = tracker.getAccuracy()
  showResults(stats, accuracy, sequence.length)
}

// Function to advance to next stimulus
function advanceToNext() {
  if (!isGameActive) return

  const currentState = engine.getState()

  // Check if current stimulus was a match the player did not mark
  if (currentState.currentIndex > 0 && !markedCurrent) {
    tracker.advanceWithoutResponse(currentState.currentIndex, currentState.isMatch)
    const stats = tracker.getStats()
    updateScoreDisplay(stats.hits, stats.misses + stats.falseAlarms)
  }

  // Check if game is finished
  if (engine.isFinished()) {
    finishGame()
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
  if (!isGameActive || markedCurrent) return // Ignore presses outside play or double marks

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

// Initialize controls
initMatchButton(onMatchPress)
initPlayAgain(returnToMenu)

// Menu and Configuration Screen Logic
function updateNTitle() {
  const nSpan = document.getElementById('n-back-title')
  if (nSpan) {
    nSpan.textContent = N
  }
}

function showMainMenu() {
  const menu = document.getElementById('main-menu')
  const app = document.getElementById('app')
  const resultsScreen = document.getElementById('results-screen')
  const tutorialButton = document.getElementById('tutorial-button')
  const tutorialHint = document.getElementById('tutorial-hint')
  
  menu.classList.remove('hidden')
  app.classList.add('hidden')
  resultsScreen.classList.add('hidden')
  
  // Update N display
  updateNTitle()
  
  // Highlight tutorial button and show hint on first visit
  if (!hasSeenTutorial()) {
    tutorialButton.classList.add('tutorial-highlight')
    tutorialHint.classList.remove('hidden')
    tutorialHint.classList.add('tutorial-hint-animate')
  } else {
    tutorialButton.classList.remove('tutorial-highlight')
    tutorialHint.classList.add('hidden')
    tutorialHint.classList.remove('tutorial-hint-animate')
  }
}

function returnToMenu() {
  isGameActive = false
  clearTimers()
  showMainMenu()
}

function initMenuListeners() {
  const startButton = document.getElementById('start-button')
  const decrementNButton = document.getElementById('decrement-n')
  const incrementNButton = document.getElementById('increment-n')
  const exitButton = document.getElementById('exit-button')
  
  startButton.addEventListener('click', () => {
    markTutorialAsSeen() // Mark as seen when starting game
    startGame()
  })
  
  decrementNButton.addEventListener('click', () => {
    if (N > 1) {
      N--
      saveNValue(N)
      updateNTitle()
    }
  })
  
  incrementNButton.addEventListener('click', () => {
    if (N < 9) {
      N++
      saveNValue(N)
      updateNTitle()
    }
  })
  
  exitButton.addEventListener('click', () => {
    returnToMenu()
  })
}

// Override startGame to handle menu transition
const originalStartGame = startGame
function startGameWithTransition() {
  const menu = document.getElementById('main-menu')
  const app = document.getElementById('app')
  const resultsScreen = document.getElementById('results-screen')
  
  menu.classList.add('hidden')
  app.classList.remove('hidden')
  resultsScreen.classList.add('hidden')
  
  originalStartGame()
}

// Replace startGame reference
startGame = startGameWithTransition

// Initialize
initTheme()
initThemeToggle()
initMenuListeners()

// Guard against a second module evaluation (HMR) starting an extra timer
if (!window.nbackInitialized) {
  window.nbackInitialized = true
  showMainMenu()
}

export { sequence, engine, tracker }
