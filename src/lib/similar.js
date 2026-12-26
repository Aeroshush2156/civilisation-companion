// "Explore similar": suggestions attached to a work. Mostly things outside the series; a
// suggestion that is also in the app carries the id of that work so the sheet can jump to it.
// Rows come from works.select('work_suggestions!work_suggestions_work_id_fkey(...)'): the hint is needed because the table also points at works through in_app_work_id.
import { wikipediaLink } from '@/lib/wikipediaLink'

export function toSuggestions(rows) {
  return [...(rows ?? [])]
    .sort((a, b) => a.position - b.position)
    .map((r) => ({
      id: r.id,
      title: r.title,
      creator: r.creator ?? null,
      location: r.location,
      why: r.why,
      inAppWorkId: r.in_app_work_id ?? null,
      wiki: wikipediaLink({ url: r.wikipedia_url, title: r.wikipedia_title, kind: 'article' }),
    }))
}

// The first stop that shows the suggested work, so a tap can open it. Null when it is not in the app.
export function stopForSuggestion(stops, suggestion) {
  if (!suggestion.inAppWorkId) return null
  return stops.find((s) => s.workId === suggestion.inAppWorkId) ?? null
}
