export const FEEDBACK_MAX = 2000

// Trim a feedback note and cap its length; null when there is nothing to send.
export function cleanFeedback(text) {
  if (typeof text !== 'string') return null
  const t = text.trim().slice(0, FEEDBACK_MAX).trim()
  return t || null
}
