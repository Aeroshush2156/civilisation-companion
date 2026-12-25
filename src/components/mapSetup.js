import { Map as MapLibreMap, NavigationControl, setWorkerUrl } from 'maplibre-gl'
import mapWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { layers, namedFlavor } from '@protomaps/basemaps'

export { MapLibreMap, NavigationControl }

export const KEY = import.meta.env.VITE_PROTOMAPS_KEY

// MapLibre 6 loads its worker from next to its own file, which doesn't exist once Vite
// bundles it, so the worker file is shipped as an asset of ours (same as Apicius).
setWorkerUrl(mapWorkerUrl)

const origin = () => window.location.origin

// Protomaps tiles when a key is set. Without one, a plain sea-coloured style so the markers
// still work in local development.
export function mapStyle() {
  const glyphs = `${origin()}/map-assets/fonts/{fontstack}/{range}.pbf`
  if (!KEY) {
    return { version: 8, glyphs, sources: {}, layers: [{ id: 'sea', type: 'background', paint: { 'background-color': '#1b2f27' } }] }
  }
  return {
    version: 8,
    glyphs,
    sprite: `${origin()}/map-assets/sprites/v4/dark`,
    sources: {
      protomaps: {
        type: 'vector',
        url: `https://api.protomaps.com/tiles/v4.json?key=${KEY}`,
        attribution: '<a href="https://protomaps.com">Protomaps</a> © <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>',
      },
    },
    layers: layers('protomaps', namedFlavor('dark'), { lang: 'en' }),
  }
}

// Colours mirror the theme tokens in index.css (MapLibre paint properties can't read CSS variables).
export const PIN = { stop: '#c79a3b', selected: '#b5533c', near: '#4f7f7a', seen: '#5e8f58', text: '#1d1712', ring: '#f1e8d4' }
