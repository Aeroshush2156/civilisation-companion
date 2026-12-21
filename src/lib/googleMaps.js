// Directions are handed to the Google Maps app with a plain deep link: no API key, no billing
// (docs/adr/0001-map-and-directions.md).
export function directionsUrl(lat, lon) {
  if (lat == null || lon == null) return null
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`
}
