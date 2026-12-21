import { describe, it, expect } from 'vitest'
import { fullSeriesUrl } from '@/lib/fullSeries'

describe('fullSeriesUrl', () => {
  it('uses the country from the locale', () => {
    expect(fullSeriesUrl('en-GB')).toBe('https://www.justwatch.com/uk/tv-series/civilisation')
    expect(fullSeriesUrl('nl-NL')).toBe('https://www.justwatch.com/nl/tv-series/civilisation')
  })

  it('falls back to the US page', () => {
    expect(fullSeriesUrl('en')).toBe('https://www.justwatch.com/us/tv-series/civilisation')
    expect(fullSeriesUrl(undefined)).toBe('https://www.justwatch.com/us/tv-series/civilisation')
    expect(fullSeriesUrl('xx-<script>')).toBe('https://www.justwatch.com/us/tv-series/civilisation')
  })
})
