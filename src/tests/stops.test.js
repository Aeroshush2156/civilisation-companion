import { describe, it, expect } from 'vitest'
import { flattenClips, stopsForEpisode, neighbours, clipLength, nearestStops, MAX_CLIP_SECONDS } from '@/lib/stops'

const rows = [
  { id: 'c2', episode_number: 1, start_s: 100, end_s: 130, storage_path: 'ep01/b.mp4',
    places: { id: 'p2', name: 'B', country: 'France', lat: 43.9, lon: 4.5, location_confidence: 'high', notes: 'b' } },
  { id: 'c1', episode_number: 1, start_s: 10, end_s: 40, storage_path: 'ep01/a.mp4',
    places: { id: 'p1', name: 'A', country: 'France', lat: 43.8, lon: 4.3, location_confidence: 'low', notes: 'a' } },
  { id: 'c3', episode_number: 2, start_s: 5, end_s: 9, storage_path: 'ep02/c.mp4',
    places: { id: 'p3', name: 'C', country: 'Italy', lat: null, lon: null, location_confidence: 'low', notes: '' } },
]

describe('flattenClips', () => {
  it('turns joined clip rows into stops, ordered by episode then start time', () => {
    const stops = flattenClips(rows)
    expect(stops.map((s) => s.id)).toEqual(['c1', 'c2', 'c3'])
    expect(stops[0]).toMatchObject({
      id: 'c1', placeId: 'p1', episode: 1, name: 'A', country: 'France',
      lat: 43.8, lon: 4.3, startS: 10, endS: 40, storagePath: 'ep01/a.mp4', confidence: 'low',
    })
  })

  it('skips clips whose place is missing', () => {
    expect(flattenClips([{ id: 'x', episode_number: 1, start_s: 0, end_s: 5, places: null }])).toEqual([])
  })
})

describe('flattenClips titles', () => {
  it('carries the clip title, or null when there is none', () => {
    const withTitle = [{ ...rows[0], title: 'Vermeer, The Milkmaid' }]
    expect(flattenClips(withTitle)[0].title).toBe('Vermeer, The Milkmaid')
    expect(flattenClips([rows[1]])[0].title).toBeNull()
  })
})

describe('stopsForEpisode', () => {
  it('returns only that episode in order', () => {
    const stops = flattenClips(rows)
    expect(stopsForEpisode(stops, 1).map((s) => s.id)).toEqual(['c1', 'c2'])
    expect(stopsForEpisode(stops, 9)).toEqual([])
  })
})

describe('neighbours', () => {
  it('finds the previous and next stop in the same episode', () => {
    const stops = flattenClips(rows)
    expect(neighbours(stops, 'c1')).toEqual({ prev: null, next: stops[1] })
    expect(neighbours(stops, 'c2')).toEqual({ prev: stops[0], next: null })
    expect(neighbours(stops, 'c3')).toEqual({ prev: null, next: null })
  })

  it('returns nothing for an unknown id', () => {
    expect(neighbours(flattenClips(rows), 'nope')).toEqual({ prev: null, next: null })
  })
})

describe('clipLength', () => {
  it('is the clip duration in seconds', () => {
    expect(clipLength({ startS: 10, endS: 40 })).toBe(30)
  })

  it('is capped, because clips are meant to be short', () => {
    expect(clipLength({ startS: 0, endS: 743 })).toBe(MAX_CLIP_SECONDS)
  })

  it('is never negative', () => {
    expect(clipLength({ startS: 50, endS: 40 })).toBe(0)
  })
})

describe('nearestStops', () => {
  it('returns the closest located stops first and ignores unlocated ones', () => {
    const stops = flattenClips(rows)
    const near = nearestStops(stops, { lat: 43.81, lon: 4.31 }, 5)
    expect(near.map((s) => s.id)).toEqual(['c1', 'c2'])
  })

  it('limits the count', () => {
    const stops = flattenClips(rows)
    expect(nearestStops(stops, { lat: 43.8, lon: 4.3 }, 1)).toHaveLength(1)
  })
})

describe('flattenClips works', () => {
  it('attaches the joined work, or null when the clip has none', () => {
    const work = { title: 'W', kind: 'building', creator: 'X', year_started: 1700, year_completed: 1710, circa: false,
      style: 'Baroque', commissioner: null, medium: null, size: null, museum: null, visiting: null }
    const stops = flattenClips([{ ...rows[0], works: work }, rows[1]])
    expect(stops.find((s) => s.id === 'c2').work).toMatchObject({ title: 'W', yearStarted: 1700, yearCompleted: 1710, creator: 'X' })
    expect(stops.find((s) => s.id === 'c1').work).toBeNull()
  })
})
