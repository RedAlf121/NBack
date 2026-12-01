/**
 * Tutorial main entry point.
 * Manages the interactive tutorial flow with auto-advancing sequence.
 */

import { TutorialSequence } from './ui/tutorial-sequence.js'
import { TutorialSteps } from './ui/tutorial-steps.js'

const COLORS = [
  '#0077BB', '#EE7733', '#0077BB', '#CCBB44',
  '#228833', '#EE7733', '#228833', '#A0522D'
]

const N = 2
const steps = new TutorialSteps()

// Find all match positions in the sequence
function findMatchPositions() {
  const matches = []
  for (let i = N; i < COLORS.length; i++) {
    if (COLORS[i] === COLORS[i - N]) {
      matches.push(i)
    }
  }
  return matches
}

const MATCH_POSITIONS = findMatchPositions() // [2, 6]
let currentMatchIndex = 0
let sequence3 = null
let advanceInterval = null

// Step 1: Show sequence and animate pointer through entire sequence
const sequence1 = new TutorialSequence(
  document.getElementById('sequence-display-1'),
  COLORS,
  N
)
sequence1.render()

// Animate pointer automatically through entire sequence
let pointer1 = 0
const interval1 = setInterval(() => {
  pointer1++
  if (pointer1 < COLORS.length) {
    sequence1.advance()
  } else {
    clearInterval(interval1)
    // Auto-advance to step 2 after 1 second
    setTimeout(() => {
      steps.next()
      setupStep2()
    }, 1000)
  }
}, 2000)

// Step 2: Show comparison at index 2
function setupStep2() {
  const sequence2 = new TutorialSequence(
    document.getElementById('sequence-display-2'),
    COLORS,
    N
  )
  sequence2.moveTo(2) // Position at index 2 to show the first match
  sequence2.setArrowVisible(true) // Show arrow pointing to N-back
  
  // Auto-advance to step 3 after 3.5 seconds
  setTimeout(() => {
    steps.next()
    setupStep3()
  }, 3500)
}

// Step 3: Interactive match detection
function setupStep3() {
  sequence3 = new TutorialSequence(
    document.getElementById('sequence-display-3'),
    COLORS,
    N
  )
  sequence3.moveTo(0)
  
  const feedbackEl = document.getElementById('feedback-3')
  const matchButton = document.getElementById('match-button-3')
  const currentColorDisplay = document.getElementById('current-color-display-3')
  const matchCountEl = document.getElementById('match-count')
  const completionMessageEl = document.getElementById('completion-message-3')
  
  // Initialize current color display
  currentColorDisplay.style.backgroundColor = COLORS[0]
  matchCountEl.textContent = '0'
  completionMessageEl.textContent = ''
  completionMessageEl.className = 'completion-message'
  
  currentMatchIndex = 0
  
  // Function to handle match press
  const onMatchPress = () => {
    const currentIndex = sequence3.currentIndex
    
    // Check if this is the next expected match
    if (currentMatchIndex < MATCH_POSITIONS.length && 
        currentIndex === MATCH_POSITIONS[currentMatchIndex]) {
      // Correct match! Highlight both cells without arrow
      sequence3.setHighlightBoth(true)
      feedbackEl.textContent = '✓ ¡Correcto!'
      feedbackEl.className = 'feedback feedback-success'
      
      currentMatchIndex++
      matchCountEl.textContent = currentMatchIndex.toString()
      
      // If all matches found, advance to step 4
      if (currentMatchIndex >= MATCH_POSITIONS.length) {
        clearInterval(advanceInterval)
        matchButton.disabled = true
        
        setTimeout(() => {
          steps.next()
        }, 1500)
      }
    } else {
      // Incorrect match
      feedbackEl.textContent = '✗ Ese no es un match'
      feedbackEl.className = 'feedback feedback-error'
      
      setTimeout(() => {
        feedbackEl.textContent = ''
        feedbackEl.className = 'feedback'
      }, 1000)
    }
  }
  
  // Auto-advance the sequence
  advanceInterval = setInterval(() => {
    const previousIndex = sequence3.currentIndex
    sequence3.advance()
    const currentIndex = sequence3.currentIndex
    
    // Update current color display
    currentColorDisplay.style.backgroundColor = COLORS[currentIndex]
    
    // If we've reached the end and haven't completed all matches
    if (currentIndex >= COLORS.length - 1 && previousIndex < COLORS.length - 1) {
      clearInterval(advanceInterval)
      matchButton.disabled = true
      
      // Check if all matches were found
      if (currentMatchIndex < MATCH_POSITIONS.length) {
        completionMessageEl.textContent = 'No completaste todos los matches. Intenta de nuevo...'
        completionMessageEl.className = 'completion-message error'
        
        // Restart the tutorial step after 3 seconds
        setTimeout(() => {
          steps.showStep(3)
          setupStep3()
        }, 3000)
      }
    }
  }, 2000)
  
  matchButton.addEventListener('click', onMatchPress)
  
  // Keyboard shortcut: spacebar
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault()
      onMatchPress()
    }
  })
}

// Initialize: show step 1
steps.showStep(1)
