import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LocateFixed } from 'lucide-react'
import MapView from '@/components/MapView'
import PlaceSheet from '@/components/PlaceSheet'
import { Button } from '@/components/ui/button'
import { EPISODES } from '@/data/episodes'
import { nearestStops } from '@/lib/stops'
import { cn } from '@/lib/utils'

export default function MapPage({ stops, visits }) {
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState(0)
  const [here, setHere] = useState(null)
  const [nearIds, setNearIds] = useState([])
  const [geoError, setGeoError] = useState(null)

  const shown = useMemo(() => stops.filter((s) => !filter || s.episode === filter), [stops, filter])
  const selected = stops.find((s) => s.id === params.get('stop')) ?? null
  const select = (id) => setParams(id ? { stop: id } : {}, { replace: true })

  function nearMe() {
    setGeoError(null)
    if (!navigator.geolocation) return setGeoError('Location is not available on this device.')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const me = { lat: coords.latitude, lon: coords.longitude }
        setNearIds(nearestStops(shown, me, 3).map((s) => s.id))
        setHere(me)
      },
      () => setGeoError('Could not get your location. Allow location access and try again.'),
      { enableHighAccuracy: false, timeout: 10000 },
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="border-b border-border bg-panel px-4 pb-2 pt-[max(0.875rem,env(safe-area-inset-top))]">
        <div className="eyebrow">A personal view by Kenneth Clark</div>
        <h1 className="font-display text-3xl font-semibold tracking-wide">Civilisation</h1>
      </header>
      <div className="flex gap-1.5 overflow-x-auto bg-panel px-4 py-2.5" role="group" aria-label="Filter by episode">
        {[0, ...EPISODES.map((_, i) => i + 1)].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={filter === n}
            onClick={() => { setFilter(n); select(null) }}
            className={cn(
              'shrink-0 cursor-pointer rounded-md border px-2.5 py-1 text-xs tracking-wide',
              filter === n ? 'border-accent bg-accent text-accent-foreground' : 'border-border',
            )}
          >
            {n ? `Ep ${n}` : 'All'}
          </button>
        ))}
      </div>
      <div className="relative min-h-0 flex-1">
        <MapView stops={shown} selectedId={selected?.id} nearIds={nearIds} userLocation={here} onSelect={select} />
        <span className="absolute left-3 top-3 border border-border bg-panel px-2 py-1 text-[0.7rem] text-muted-foreground">
          {shown.filter((s) => s.lat != null).length} places
        </span>
        <Button variant="outline" size="sm" className="absolute right-3 top-3 bg-panel" onClick={nearMe}>
          <LocateFixed /> Near me
        </Button>
        {geoError && <p role="alert" className="absolute inset-x-3 top-14 border border-border bg-panel p-2 text-xs">{geoError}</p>}
        {selected && <PlaceSheet stop={selected} stops={shown} visits={visits} onSelect={select} onClose={() => select(null)} />}
      </div>
    </div>
  )
}
