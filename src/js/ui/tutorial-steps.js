/**
 * Tutorial steps controller.
 * Manages the flow between tutorial steps.
 */
export class TutorialSteps {
  constructor() {
    this.currentStep = 1
    this.totalSteps = 4
  }

  /**
   * Shows only the specified step, hiding all others.
   * @param {number} step - Step number (1-based)
   */
  showStep(step) {
    this.currentStep = step
    
    // Hide all steps
    document.querySelectorAll('.tutorial-step').forEach(el => {
      el.classList.add('hidden')
    })
    
    // Show the specified step
    const stepEl = document.getElementById(`step-${step}`)
    if (stepEl) {
      stepEl.classList.remove('hidden')
    }
  }

  /**
   * Advances to the next step if not at the last step.
   */
  next() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++
      this.showStep(this.currentStep)
    }
  }

  /**
   * Returns the current step number.
   * @returns {number}
   */
  getCurrent() {
    return this.currentStep
  }
}
