import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { TutorialSteps } from '../../src/js/ui/tutorial-steps.js'

describe('TutorialSteps', () => {
  let steps
  let stepElements

  beforeEach(() => {
    // Crear estructura DOM de prueba
    document.body.innerHTML = `
      <div id="step-1" class="tutorial-step">Paso 1</div>
      <div id="step-2" class="tutorial-step">Paso 2</div>
      <div id="step-3" class="tutorial-step">Paso 3</div>
      <div id="step-4" class="tutorial-step">Paso 4</div>
    `
    steps = new TutorialSteps()
    stepElements = [
      document.getElementById('step-1'),
      document.getElementById('step-2'),
      document.getElementById('step-3'),
      document.getElementById('step-4')
    ]
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  describe('showStep', () => {
    it('shows only the specified step', () => {
      steps.showStep(2)
      expect(stepElements[0].classList.contains('hidden')).toBe(true)
      expect(stepElements[1].classList.contains('hidden')).toBe(false)
      expect(stepElements[2].classList.contains('hidden')).toBe(true)
      expect(stepElements[3].classList.contains('hidden')).toBe(true)
    })

    it('shows step 1 initially', () => {
      steps.showStep(1)
      expect(stepElements[0].classList.contains('hidden')).toBe(false)
      expect(stepElements[1].classList.contains('hidden')).toBe(true)
    })
  })

  describe('next', () => {
    it('advances from step 1 to step 2', () => {
      steps.showStep(1)
      steps.next()
      expect(steps.getCurrent()).toBe(2)
      expect(stepElements[1].classList.contains('hidden')).toBe(false)
    })

    it('advances through all steps', () => {
      steps.showStep(1)
      steps.next()
      steps.next()
      steps.next()
      expect(steps.getCurrent()).toBe(4)
      expect(stepElements[3].classList.contains('hidden')).toBe(false)
    })

    it('does not advance beyond the last step', () => {
      steps.showStep(4)
      steps.next()
      expect(steps.getCurrent()).toBe(4)
      expect(stepElements[3].classList.contains('hidden')).toBe(false)
    })
  })

  describe('getCurrent', () => {
    it('returns 1 initially', () => {
      expect(steps.getCurrent()).toBe(1)
    })

    it('returns the current step after advancing', () => {
      steps.showStep(1)
      steps.next()
      expect(steps.getCurrent()).toBe(2)
    })
  })
})
