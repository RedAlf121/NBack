import { generateSequence } from './game/sequence-generator.js'
import { GameEngine } from './game/game-engine.js'
import { showStimulus } from './ui/stimulus-display.js'

const N = 2
const MATCH_PROBABILITY = 0.4
const SEQUENCE_LENGTH = 30
const STIMULUS_INTERVAL_MS = 3000

const COLORS = [
  '#0077BB', // azul
  '#EE7733', // naranja
  '#CCBB44', // amarillo
  '#228833', // verde
  '#A0522D', // marrón (sienna)
  '#882255', // púrpura oscuro (reemplaza gris para mejor contraste)
]

// Generate the sequence
const sequence = generateSequence(SEQUENCE_LENGTH, N, MATCH_PROBABILITY, COLORS)

// Debug: log the full sequence
console.log('NBack sequence:', sequence)
console.log('Total stimuli:', sequence.length)
console.log('N =', N, '| Match probability =', MATCH_PROBABILITY)

// Initialize game engine
const engine = new GameEngine(sequence, N)

// Show first stimulus
showStimulus(engine.getState().currentStimulus)

// Advance automatically every STIMULUS_INTERVAL_MS
let intervalId = setInterval(() => {
  const state = engine.getState()

  if (state.currentIndex >= sequence.length - 1) {
    clearInterval(intervalId)
    console.log('Game finished')
    return
  }

  engine.advance()
  const newState = engine.getState()
  showStimulus(newState.currentStimulus)

  console.log(
    `Stimulus ${newState.currentIndex + 1}/${sequence.length}:`,
    newState.currentStimulus,
    newState.isMatch ? '(MATCH)' : ''
  )
}, STIMULUS_INTERVAL_MS)

export { sequence, engine }
