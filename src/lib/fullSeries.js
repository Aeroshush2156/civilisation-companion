// Clips are short excerpts. JustWatch lists where the full series can be watched or bought in each
// country, so we link to the page for the visitor's country (US if unknown).
const BASE = 'https://www.justwatch.com'

export function fullSeriesUrl(locale = typeof navigator !== 'undefined' ? navigator.language : undefined) {
  const match = /^[a-z]{2,3}-([A-Za-z]{2})$/.exec(locale ?? '')
  let country = match ? match[1].toLowerCase() : 'us'
  if (country === 'gb') country = 'uk' // JustWatch uses uk
  return `${BASE}/${country}/tv-series/civilisation`
}
