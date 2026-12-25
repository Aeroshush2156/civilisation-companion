import { isSeen, seenKey } from '@/lib/visits'

// What the map draws: one item per thing you can tick off (see visits.js), with a location.
// A group on the map shows how many of these it holds, so a work filmed in three clips counts once.
export function mapItems(stops, seen) {
  const done = new Set()
  const items = []
  for (const s of stops) {
    if (s.lat == null || s.lon == null) continue
    const key = seenKey(s)
    if (done.has(key)) continue
    done.add(key)
    items.push({ id: s.id, episode: s.episode, lat: s.lat, lon: s.lon, seen: isSeen(seen, s) ? 1 : 0 })
  }
  return items
}
