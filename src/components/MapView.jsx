import { useEffect, useRef } from 'react'
import { MapLibreMap, NavigationControl, PIN, mapStyle } from '@/components/mapSetup'

// Starts on Europe, where nearly all the places are (Chris, 21 Dec).
const EUROPE = { center: [5, 48], zoom: 3.4 }

function toGeoJSON(stops) {
  return {
    type: 'FeatureCollection',
    features: stops
      .filter((s) => s.lat != null && s.lon != null)
      .map((s) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [s.lon, s.lat] },
        properties: { id: s.id, episode: s.episode },
      })),
  }
}

export default function MapView({ stops, selectedId, nearIds = [], userLocation, onSelect }) {
  const box = useRef(null)
  const mapRef = useRef(null)
  const readyRef = useRef(false)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const latest = useRef({})
  latest.current = { stops, selectedId, nearIds }

  useEffect(() => {
    const map = new MapLibreMap({ container: box.current, style: mapStyle(), ...EUROPE, attributionControl: { compact: true } })
    mapRef.current = map
    map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right')
    map.on('error', (e) => console.error('map error:', e.error?.message ?? e))
    map.on('load', () => {
      map.addSource('stops', { type: 'geojson', data: toGeoJSON(latest.current.stops), cluster: true, clusterRadius: 30, clusterMaxZoom: 6 })
      map.addSource('me', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
      map.addLayer({
        id: 'clusters', type: 'circle', source: 'stops', filter: ['has', 'point_count'],
        paint: { 'circle-color': PIN.stop, 'circle-stroke-color': PIN.text, 'circle-stroke-width': 1.5, 'circle-radius': ['step', ['get', 'point_count'], 15, 5, 19, 15, 24] },
      })
      map.addLayer({
        id: 'cluster-count', type: 'symbol', source: 'stops', filter: ['has', 'point_count'],
        layout: { 'text-field': ['to-string', ['get', 'point_count']], 'text-font': ['Noto Sans Medium'], 'text-size': 12, 'text-allow-overlap': true },
        paint: { 'text-color': PIN.text },
      })
      map.addLayer({
        id: 'stop', type: 'circle', source: 'stops', filter: ['!', ['has', 'point_count']],
        paint: { 'circle-color': PIN.stop, 'circle-stroke-color': PIN.text, 'circle-stroke-width': 1.5, 'circle-radius': 11 },
      })
      map.addLayer({
        id: 'stop-episode', type: 'symbol', source: 'stops', filter: ['!', ['has', 'point_count']],
        layout: { 'text-field': ['to-string', ['get', 'episode']], 'text-font': ['Noto Sans Medium'], 'text-size': 12, 'text-allow-overlap': true },
        paint: { 'text-color': PIN.text },
      })
      map.addLayer({
        id: 'me', type: 'circle', source: 'me',
        paint: { 'circle-color': PIN.ring, 'circle-radius': 6, 'circle-stroke-color': PIN.near, 'circle-stroke-width': 3 },
      })
      map.on('click', 'stop', (e) => onSelectRef.current(e.features[0].properties.id))
      map.on('click', 'clusters', async (e) => {
        const f = map.queryRenderedFeatures(e.point, { layers: ['clusters'] })[0]
        const zoom = await map.getSource('stops').getClusterExpansionZoom(f.properties.cluster_id)
        map.easeTo({ center: f.geometry.coordinates, zoom: zoom + 0.5 })
      })
      for (const id of ['stop', 'clusters']) {
        map.on('mouseenter', id, () => { map.getCanvas().style.cursor = 'pointer' })
        map.on('mouseleave', id, () => { map.getCanvas().style.cursor = '' })
      }
      readyRef.current = true
      paint()
    })
    function paint() {
      if (!readyRef.current) return
      const { selectedId: sel, nearIds: near } = latest.current
      map.setPaintProperty('stop', 'circle-color', [
        'match', ['get', 'id'], sel || '__none__', PIN.selected, ...(near.length ? [near, PIN.near] : []), PIN.stop,
      ])
      map.setPaintProperty('stop', 'circle-radius', ['case', ['==', ['get', 'id'], sel ?? ''], 14, 11])
    }
    mapRef.current.paint = paint
    return () => { readyRef.current = false; map.remove(); mapRef.current = null }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (map && readyRef.current) map.getSource('stops').setData(toGeoJSON(stops))
  }, [stops])

  useEffect(() => { mapRef.current?.paint?.() }, [selectedId, nearIds])

  // Keep the selected place visible above the sheet that opens over the lower part of the map.
  useEffect(() => {
    const map = mapRef.current
    const stop = latest.current.stops.find((s) => s.id === selectedId)
    if (!map || !stop || stop.lat == null) return
    const go = () => map.easeTo({ center: [stop.lon, stop.lat], padding: { bottom: 340, top: 0, left: 0, right: 0 }, duration: 400 })
    if (readyRef.current) go()
    else map.once('load', go)
  }, [selectedId])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !readyRef.current || !userLocation) return
    map.getSource('me').setData({ type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [userLocation.lon, userLocation.lat] }, properties: {} }] })
    const near = latest.current.stops.filter((s) => latest.current.nearIds.includes(s.id) && s.lat != null)
    const lngs = [userLocation.lon, ...near.map((s) => s.lon)]
    const lats = [userLocation.lat, ...near.map((s) => s.lat)]
    map.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: 70, maxZoom: 12, duration: 600 })
  }, [userLocation])

  // MapLibre sets position: relative on its container, so the sizing lives on a wrapper.
  return (
    <div className="absolute inset-0 bg-sea">
      <div ref={box} className="h-full w-full" aria-label="Map of the places" />
    </div>
  )
}
