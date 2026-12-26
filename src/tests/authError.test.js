import { describe, expect, it } from 'vitest'
import { signInErrorMessage } from '@/lib/authError'

describe('signInErrorMessage', () => {
  it('says the app is full when the user limit was hit', () => {
    const q = '?error=server_error&error_description=Database+error+saving+new+user'
    expect(signInErrorMessage(q, '')).toMatch(/full for now/)
    expect(signInErrorMessage('', '#error_description=app_full%3A+the+app+is+full')).toMatch(/full for now/)
  })
  it('gives a generic message for other errors', () => {
    expect(signInErrorMessage('?error=access_denied&error_description=Signups+not+allowed', '')).toMatch(/could not sign you in/i)
  })
  it('returns null when there is no error', () => {
    expect(signInErrorMessage('', '')).toBeNull()
  })
})
