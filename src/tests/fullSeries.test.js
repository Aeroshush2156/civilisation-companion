import { describe, it, expect } from 'vitest'
import { fullSeriesUrl } from '@/lib/fullSeries'

const url = (c) => `https://www.justwatch.com/${c}/search?q=civilisation%20kenneth%20clark`

describe('fullSeriesUrl', () => {
  it('uses the country from the locale when supported', () => {
    expect(fullSeriesUrl('en-GB')).toBe(url('uk'))
    expect(fullSeriesUrl('nl-NL')).toBe(url('nl'))
  })

  it('falls back to the US page', () => {
    expect(fullSeriesUrl('en')).toBe(url('us'))
    expect(fullSeriesUrl(undefined)).toBe(url('us'))
    expect(fullSeriesUrl('de-DE')).toBe(url('us'))
    expect(fullSeriesUrl('xx-<script>')).toBe(url('us'))
  })
})
