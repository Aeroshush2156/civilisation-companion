import { describe, it, expect } from 'vitest'
import { visitLink } from '@/lib/visitLink'

describe('visitLink', () => {
  it('labels a ticket page', () => {
    expect(visitLink({ url: 'https://example.org/tickets', kind: 'tickets' }))
      .toEqual({ url: 'https://example.org/tickets', label: 'Book tickets' })
  })

  it('labels an information page', () => {
    expect(visitLink({ url: 'https://example.org/visit', kind: 'info' }))
      .toEqual({ url: 'https://example.org/visit', label: 'Visitor information' })
  })

  it('returns null when there is no link', () => {
    expect(visitLink({ url: null, kind: null })).toBeNull()
    expect(visitLink(undefined)).toBeNull()
  })

  it('refuses anything that is not https', () => {
    expect(visitLink({ url: 'javascript:alert(1)', kind: 'info' })).toBeNull()
    expect(visitLink({ url: 'http://example.org', kind: 'info' })).toBeNull()
  })

  it('falls back to visitor information for an unknown kind', () => {
    expect(visitLink({ url: 'https://example.org', kind: 'x' })?.label).toBe('Visitor information')
  })
})
