// Clips are short excerpts. JustWatch lists where the full series can be watched or bought in each
// country, so we link to a search on the page for the visitor's country (US if unknown).
// Only countries whose search URL was checked live are listed; others (e.g. de, fr use localised
// paths and 404) fall back to the US page. Extend SUPPORTED after checking more.
const BASE = 'https://www.justwatch.com'
const SUPPORTED = new Set(['us', 'uk', 'nl', 'au', 'ca'])
const QUERY = encodeURIComponent('civilisation kenneth clark')

export function fullSeriesUrl(locale = typeof navigator !== 'undefined' ? navigator.language : undefined) {
  const match = /^[a-z]{2,3}-([A-Za-z]{2})$/.exec(locale ?? '')
  let country = match ? match[1].toLowerCase() : 'us'
  if (country === 'gb') country = 'uk' // JustWatch uses uk
  if (!SUPPORTED.has(country)) country = 'us'
  return `${BASE}/${country}/search?q=${QUERY}`
}
