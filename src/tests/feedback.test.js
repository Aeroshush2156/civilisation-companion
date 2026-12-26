import { describe, expect, it } from 'vitest'
import { cleanFeedback, FEEDBACK_MAX } from '@/lib/feedback'

describe('cleanFeedback', () => {
  it('trims whitespace', () => {
    expect(cleanFeedback('  lovely app \n')).toBe('lovely app')
  })
  it('returns null for empty or non-string input', () => {
    expect(cleanFeedback('   ')).toBeNull()
    expect(cleanFeedback(undefined)).toBeNull()
  })
  it('cuts to the maximum length', () => {
    expect(cleanFeedback('a'.repeat(FEEDBACK_MAX + 50))).toHaveLength(FEEDBACK_MAX)
  })
})
