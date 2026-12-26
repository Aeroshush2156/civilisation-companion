// A "stop" is one appearance of a place in an episode: a clip row joined with its place.
// The map, the episode pages and the place sheet all work with stops.

import { toSuggestions } from '@/lib/similar'

export const MAX_CLIP_SECONDS = 60

// Rows come from: clips.select('id, title, episode_number, start_s, end_s, storage_path, places(...), works(...)')
export function flattenClips(rows) {
  return rows
    .filter((r) => r.places)
    .map((r) => ({
      id: r.id,
      placeId: r.places.id,
      episode: r.episode_number,
      title: r.title ?? null,
      name: r.places.name,
      country: r.places.country,
      lat: r.places.lat,
      lon: r.places.lon,
      confidence: r.places.location_confidence,
      notes: r.places.notes,
      visitUrl: r.places.visit_url ?? null,
      visitKind: r.places.visit_kind ?? null,
      workId: r.work_id ?? null,
      work: r.works ? toWork(r.works) : null,
      startS: r.start_s,
      endS: r.end_s,
      storagePath: r.storage_path,
    }))
    .sort((a, b) => a.episode - b.episode || a.startS - b.startS)
}

function toWork(w) {
  return {
    title: w.title, kind: w.kind, creator: w.creator,
    yearStarted: w.year_started, yearCompleted: w.year_completed, circa: w.circa,
    style: w.style, commissioner: w.commissioner, medium: w.medium, size: w.size,
    museum: w.museum, visiting: w.visiting, contemporaries: w.contemporaries ?? null, sources: w.sources ?? [],
    wikipediaUrl: w.wikipedia_url ?? null, wikipediaTitle: w.wikipedia_title ?? null, wikipediaKind: w.wikipedia_kind ?? null,
    similar: toSuggestions(w.work_suggestions),
  }
}

export function stopsForEpisode(stops, episode) {
  return stops.filter((s) => s.episode === episode)
}

export function neighbours(stops, id) {
  const stop = stops.find((s) => s.id === id)
  if (!stop) return { prev: null, next: null }
  const list = stopsForEpisode(stops, stop.episode)
  const i = list.indexOf(stop)
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null }
}

export function clipLength({ startS, endS }) {
  return Math.min(Math.max(endS - startS, 0), MAX_CLIP_SECONDS)
}

const toRad = (d) => (d * Math.PI) / 180

// Great-circle distance in kilometres.
function distanceKm(a, b) {
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

export function nearestStops(stops, here, count = 3) {
  return stops
    .filter((s) => s.lat != null && s.lon != null)
    .map((s) => ({ s, d: distanceKm(here, s) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, count)
    .map(({ s }) => s)
}
