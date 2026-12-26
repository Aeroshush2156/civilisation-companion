import { describe, it, expect } from 'vitest'
import { toSuggestions, stopForSuggestion } from '@/lib/similar'

const row = (o) => ({ id: 'x', position: 0, title: 'T', location: 'L', why: 'W', ...o })

describe('toSuggestions', () => {
  it('orders by position and maps fields', () => {
    const out = toSuggestions([row({ id: 'b', position: 2 }), row({ id: 'a', position: 1, creator: 'C', in_app_work_id: 'w1' })])
    expect(out.map((s) => s.id)).toEqual(['a', 'b'])
    expect(out[0]).toMatchObject({ creator: 'C', inAppWorkId: 'w1', location: 'L', why: 'W', wiki: null })
  })
  it('keeps only English Wikipedia https links', () => {
    const ok = toSuggestions([row({ wikipedia_url: 'https://en.wikipedia.org/wiki/Zwinger_(Dresden)', wikipedia_title: 'Zwinger (Dresden)' })])
    expect(ok[0].wiki.url).toBe('https://en.wikipedia.org/wiki/Zwinger_(Dresden)')
    const bad = toSuggestions([row({ wikipedia_url: 'javascript:alert(1)', wikipedia_title: 'x' })])
    expect(bad[0].wiki).toBeNull()
  })
  it('handles no rows', () => {
    expect(toSuggestions(null)).toEqual([])
  })
})

describe('stopForSuggestion', () => {
  const stops = [{ id: 's1', workId: 'w1' }, { id: 's2', workId: 'w2' }]
  it('finds the stop that shows the work', () => {
    expect(stopForSuggestion(stops, { inAppWorkId: 'w2' })).toBe(stops[1])
  })
  it('is null when not in the app', () => {
    expect(stopForSuggestion(stops, { inAppWorkId: null })).toBeNull()
    expect(stopForSuggestion(stops, { inAppWorkId: 'zzz' })).toBeNull()
  })
})
