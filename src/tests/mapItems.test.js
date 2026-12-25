import { describe, it, expect } from 'vitest'
import { mapItems } from '@/lib/mapItems'

const stops = [
  { id: 'c1', workId: 'w1', lat: 1, lon: 2 },
  { id: 'c2', workId: 'w1', lat: 1, lon: 2 }, // another shot of the same work
  { id: 'c3', workId: null, lat: 3, lon: 4 },
  { id: 'c4', workId: null, lat: null, lon: null }, // no coordinates yet
]

describe('mapItems', () => {
  it('has one item per thing seen, and skips stops with no location', () => {
    expect(mapItems(stops, new Set()).map((i) => i.id)).toEqual(['c1', 'c3'])
  })

  it('flags items as seen with 1 or 0, so the map can add them up in a group', () => {
    const items = mapItems(stops, new Set(['w:w1']))
    expect(items.map((i) => i.seen)).toEqual([1, 0])
  })
})
