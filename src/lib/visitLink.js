// A place can carry one link for visiting it: the official ticket page where tickets exist,
// otherwise the official visitor information page. Places that can't be visited have none.
// Only https links are used, since the value comes from the database.
const LABELS = { tickets: 'Book tickets', info: 'Visitor information' }

export function visitLink(place) {
  const url = place?.url
  if (typeof url !== 'string' || !url.startsWith('https://')) return null
  return { url, label: LABELS[place.kind] ?? LABELS.info }
}
