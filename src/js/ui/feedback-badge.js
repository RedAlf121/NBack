/**
 * Feedback badge module.
 * Shows a short result badge ("Correct" / "Fail") in place of the match button,
 * so the player gets immediate feedback after pressing.
 */

const BADGE_ID = 'feedback-badge'
const TEXT_ID = 'feedback-text'

const OUTCOMES = {
  hit: { label: '✓ Correct', colorClasses: ['text-green-600', 'dark:text-green-400'] },
  falseAlarm: { label: '✗ Fail', colorClasses: ['text-red-600', 'dark:text-red-400'] },
}

/**
 * Shows the feedback badge for the given outcome.
 * @param {'hit'|'falseAlarm'} outcome
 */
export function showFeedback(outcome) {
  const badge = document.getElementById(BADGE_ID)
  const text = document.getElementById(TEXT_ID)
  if (!badge || !text) return

  const config = OUTCOMES[outcome]
  if (!config) return

  badge.classList.remove(
    'invisible',
    'text-green-600',
    'dark:text-green-400',
    'text-red-600',
    'dark:text-red-400',
  )
  badge.classList.add(...config.colorClasses)
  text.textContent = config.label
}

/**
 * Hides the feedback badge.
 */
export function hideFeedback() {
  const badge = document.getElementById(BADGE_ID)
  if (!badge) return
  badge.classList.add('invisible')
}
