// A work can carry a Wikipedia link: its own article where there is one, otherwise a clearly
// related article (the building, the artist, the series). A related link names its article so
// it is clear what it leads to. Only English Wikipedia https links are used, since the value
// comes from the database.
const PREFIX = 'https://en.wikipedia.org/wiki/'

export function wikipediaLink(work) {
  const url = work?.url
  if (typeof url !== 'string' || !url.startsWith(PREFIX)) return null
  const label = work.kind === 'related' && work.title ? `Wikipedia: ${work.title}` : 'Read on Wikipedia'
  return { url, label }
}
