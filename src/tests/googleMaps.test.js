import { describe, it, expect } from 'vitest'
import { directionsUrl } from '@/lib/googleMaps'

describe('directionsUrl', () => {
  it('builds a Google Maps directions deep link', () => {
    expect(directionsUrl(43.8384, 4.3561)).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=43.8384,4.3561',
    )
  })

  it('keeps negative coordinates', () => {
    expect(directionsUrl(51.7714, -10.5393)).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=51.7714,-10.5393',
    )
  })

  it('returns null when the place has no coordinates', () => {
    expect(directionsUrl(null, null)).toBeNull()
    expect(directionsUrl(undefined, 4)).toBeNull()
  })
})
