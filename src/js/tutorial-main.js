/**
 * Tutorial main entry point.
 * Manages the interactive tutorial flow.
 */

import { TutorialSequence } from './ui/tutorial-sequence.js'
import { TutorialSteps } from './ui/tutorial-steps.js'

const COLORS = [
  '#0077BB', '#EE7733', '#0077BB', '#CCBB44',
  '#228833', '#EE7733', '#228833', '#A0522D'
]

const N = 2
const steps = new TutorialSteps()

// Step 1: Show sequence and animate pointer
const sequence1 = new TutorialSequence(
  document.getElementById('sequence-display-1'),
  COLORS,
  N
)
sequence1.render()

// Animate pointer automatically
let pointer1 = 0
const interval1 = setInterval(() => {
  pointer1++
  if (pointer1 < COLORS.length) {
    sequence1.advance()
  } else {
    clearInterval(interval1)
  }
}, 2000)

document.getElementById('next-1').addEventListener('click', () => {
  clearInterval(interval1)
  steps.next()
  setupStep2()
})

// Step 2: Show comparison at index 2
function setupStep2() {
  const sequence2 = new TutorialSequence(
    document.getElementById('sequence-display-2'),
    COLORS,
    N
  )
  sequence2.moveTo(2) // Position at index 2 to show the match
  
  document.getElementById('next-2').addEventListener('click', () => {
    steps.next()
    setupStep3()
  })
}

// Step 3: Interactive match detection
function setupStep3() {
  const sequence3 = new TutorialSequence(
    document.getElementById('sequence-display-3'),
    COLORS,
    N
  )
  sequence3.moveTo(2)
  
  const feedbackEl = document.getElementById('feedback-3')
  const matchButton = document.getElementById('match-button-3')
  
  matchButton.addEventListener('click', () => {
    if (sequence3.isMatch()) {
      feedbackEl.textContent = '✓ ¡Correcto!'
      feedbackEl.className = 'feedback-success'
      
      // Disable button to prevent multiple clicks
      matchButton.disabled = true
      
      // Auto-advance after 1.5 seconds
      setTimeout(() => {
        steps.next()
      }, 1500)
    } else {
      feedbackEl.textContent = '✗ Intenta de nuevo'
      feedbackEl.className = 'feedback-error'
      
      // Clear feedback after 1 second
      setTimeout(() => {
        feedbackEl.textContent = ''
        feedbackEl.className = ''
      }, 1000)
    }
  })
}

// Initialize: show step 1
steps.showStep(1)
