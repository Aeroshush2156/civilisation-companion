// "Seen in real life" is tracked per thing, not per clip: a work shown in several clips is one thing.
// Clips with no linked work stand for themselves.

export const seenKey = (stop) => (stop.workId ? `w:${stop.workId}` : `c:${stop.id}`)

export function seenKeysFromRows(rows) {
  return new Set(rows.map((r) => (r.work_id ? `w:${r.work_id}` : `c:${r.clip_id}`)))
}

export const isSeen = (seen, stop) => seen.has(seenKey(stop))

export function seenCount(stops, seen) {
  const keys = new Set(stops.map(seenKey))
  return { seen: [...keys].filter((k) => seen.has(k)).length, total: keys.size }
}

// mode: 'all' | 'seen' | 'unseen'
export function filterBySeen(stops, seen, mode) {
  if (mode === 'seen') return stops.filter((s) => isSeen(seen, s))
  if (mode === 'unseen') return stops.filter((s) => !isSeen(seen, s))
  return stops
}
