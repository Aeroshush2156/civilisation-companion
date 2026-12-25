import { useEffect, useRef } from 'react'
import { mapItems } from '@/lib/mapItems'
import { MapLibreMap, NavigationControl, PIN, mapStyle } from '@/components/mapSetup'

// Starts on Europe, where nearly all the places are (Chris, 21 Dec).
const EUROPE = { center: [5, 48], zoom: 3.4 }

function toGeoJSON(stops, seen) {
  return {
    type: 'FeatureCollection',
    features: mapItems(stops, seen).map((i) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [i.lon, i.lat] },
      properties: { id: i.id, seen: i.seen },
    })),
  }
}

// Groups keep forming up to this zoom. A group that still can't be split by then (several things
// at one spot) opens a list instead of zooming further.
const SPLIT_ZOOM = 18

export default function MapView({ stops, selectedId, nearIds = [], userLocation, seen, onSelect, onPickMany }) {
  const box = useRef(null)
  const mapRef = useRef(null)
  const readyRef = useRef(false)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const onPickManyRef = useRef(onPickMany)
  onPickManyRef.current = onPickMany
  const latest = useRef({})
  latest.current = { stops, selectedId, nearIds, seen }

  useEffect(() => {
    const map = new MapLibreMap({ container: box.current, style: mapStyle(), ...EUROPE, attributionControl: { compact: true } })
    mapRef.current = map
    map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right')
    map.on('error', (e) => console.error('map error:', e.error?.message ?? e))
    map.on('load', () => {
      map.addSource('stops', { type: 'geojson', data: toGeoJSON(latest.current.stops, latest.current.seen), maxzoom: 20, cluster: true, clusterRadius: 40, clusterMaxZoom: 19, clusterProperties: { seen: ['+', ['get', 'seen']] } })
      map.addSource('me', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
      map.addLayer({
        id: 'clusters', type: 'circle', source: 'stops', filter: ['has', 'point_count'],
        paint: {
          'circle-color': ['case', ['==', ['get', 'seen'], ['get', 'point_count']], PIN.seen, PIN.stop],
          'circle-stroke-color': ['case', ['>', ['get', 'seen'], 0], PIN.seen, PIN.text],
          'circle-stroke-width': ['case', ['>', ['get', 'seen'], 0], 3, 1.5],
          'circle-radius': ['step', ['get', 'point_count'], 15, 5, 19, 15, 24],
        },
      })
      map.addLayer({
        id: 'cluster-count', type: 'symbol', source: 'stops', filter: ['has', 'point_count'],
        layout: { 'text-field': ['case', ['all', ['>', ['get', 'seen'], 0], ['<', ['get', 'seen'], ['get', 'point_count']]], ['concat', ['to-string', ['get', 'seen']], '/', ['to-string', ['get', 'point_count']]], ['to-string', ['get', 'point_count']]], 'text-font': ['Noto Sans Medium'], 'text-size': 12, 'text-allow-overlap': true },
        paint: { 'text-color': PIN.text },
      })
      map.addLayer({
        id: 'stop', type: 'circle', source: 'stops', filter: ['!', ['has', 'point_count']],
        paint: { 'circle-color': PIN.stop, 'circle-stroke-color': PIN.text, 'circle-stroke-width': 1.5, 'circle-radius': 10 },
      })
      map.addLayer({
        id: 'me', type: 'circle', source: 'me',
        paint: { 'circle-color': PIN.ring, 'circle-radius': 6, 'circle-stroke-color': PIN.near, 'circle-stroke-width': 3 },
      })
      map.on('click', 'stop', (e) => onSelectRef.current(e.features[0].properties.id))
      map.on('click', 'clusters', async (e) => {
        const f = map.queryRenderedFeatures(e.point, { layers: ['clusters'] })[0]
        const source = map.getSource('stops')
        const zoom = await source.getClusterExpansionZoom(f.properties.cluster_id)
        if (zoom <= SPLIT_ZOOM) return map.easeTo({ center: f.geometry.coordinates, zoom: zoom + 0.5 })
        const leaves = await source.getClusterLeaves(f.properties.cluster_id, 100, 0)
        const ids = new Set(leaves.map((l) => l.properties.id))
        onPickManyRef.current?.(latest.current.stops.filter((s) => ids.has(s.id)))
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
        'case',
        ['==', ['get', 'id'], sel ?? ''], PIN.selected,
        ['in', ['get', 'id'], ['literal', near]], PIN.near,
        ['==', ['get', 'seen'], 1], PIN.seen,
        PIN.stop,
      ])
      map.setPaintProperty('stop', 'circle-radius', ['case', ['==', ['get', 'id'], sel ?? ''], 13, 10])
    }
    mapRef.current.paint = paint
    return () => { readyRef.current = false; map.remove(); mapRef.current = null }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (map && readyRef.current) map.getSource('stops').setData(toGeoJSON(stops, seen))
  }, [stops, seen])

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
