import { describe, it, expect } from 'vitest'
import { seenKey, seenKeysFromRows, isSeen, seenCount } from '@/lib/visits'

const stops = [
  { id: 'c1', workId: 'w1', episode: 1 },
  { id: 'c2', workId: 'w1', episode: 1 }, // second shot of the same work
  { id: 'c3', workId: null, episode: 1 },
  { id: 'c4', workId: 'w2', episode: 2 },
]

describe('seenKey', () => {
  it('uses the work when the clip shows one, otherwise the clip', () => {
    expect(seenKey(stops[0])).toBe('w:w1')
    expect(seenKey(stops[2])).toBe('c:c3')
  })
})

describe('seenKeysFromRows', () => {
  it('turns visit rows into a set of keys', () => {
    const set = seenKeysFromRows([{ work_id: 'w1', clip_id: null }, { work_id: null, clip_id: 'c3' }])
    expect([...set].sort()).toEqual(['c:c3', 'w:w1'])
  })
})

describe('isSeen', () => {
  it('ticks every clip of a seen work', () => {
    const seen = new Set(['w:w1'])
    expect(isSeen(seen, stops[0])).toBe(true)
    expect(isSeen(seen, stops[1])).toBe(true)
    expect(isSeen(seen, stops[2])).toBe(false)
  })
})

describe('seenCount', () => {
  it('counts distinct things, so a work shown twice counts once', () => {
    expect(seenCount(stops, new Set())).toEqual({ seen: 0, total: 3 })
    expect(seenCount(stops, new Set(['w:w1', 'c:c3']))).toEqual({ seen: 2, total: 3 })
    expect(seenCount(stops.filter((s) => s.episode === 2), new Set(['w:w1']))).toEqual({ seen: 0, total: 1 })
  })
})

import { filterBySeen } from '@/lib/visits'

describe('filterBySeen', () => {
  const seen = new Set(['w:w1'])
  it('keeps everything for "all"', () => {
    expect(filterBySeen(stops, seen, 'all')).toHaveLength(4)
  })
  it('keeps only seen things, including every clip of a seen work', () => {
    expect(filterBySeen(stops, seen, 'seen').map((s) => s.id)).toEqual(['c1', 'c2'])
  })
  it('keeps only things not yet seen', () => {
    expect(filterBySeen(stops, seen, 'unseen').map((s) => s.id)).toEqual(['c3', 'c4'])
  })
})
