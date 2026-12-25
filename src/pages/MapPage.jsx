import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, LocateFixed, X } from 'lucide-react'
import MapView from '@/components/MapView'
import PlaceSheet from '@/components/PlaceSheet'
import { Button } from '@/components/ui/button'
import { EPISODES } from '@/data/episodes'
import { nearestStops } from '@/lib/stops'
import { mapItems } from '@/lib/mapItems'
import { filterBySeen } from '@/lib/visits'
import { cn } from '@/lib/utils'

export default function MapPage({ stops, visits }) {
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState(0)
  const [here, setHere] = useState(null)
  const [nearIds, setNearIds] = useState([])
  const [geoError, setGeoError] = useState(null)
  const [seenMode, setSeenMode] = useState('all')
  const [choices, setChoices] = useState(null)

  const shown = useMemo(
    () => filterBySeen(stops.filter((s) => !filter || s.episode === filter), visits.seen, seenMode),
    [stops, filter, visits.seen, seenMode],
  )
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
      <div className="flex gap-1.5 bg-panel px-4 pb-2.5" role="group" aria-label="Filter by visited">
        {[['all', 'All'], ['unseen', 'Not visited'], ['seen', 'Visited']].map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            aria-pressed={seenMode === mode}
            onClick={() => { setSeenMode(mode); setChoices(null) }}
            className={cn(
              'shrink-0 cursor-pointer rounded-md border px-2.5 py-1 text-xs tracking-wide',
              seenMode === mode ? 'border-accent bg-accent text-accent-foreground' : 'border-border',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="relative min-h-0 flex-1">
        <MapView stops={shown} selectedId={selected?.id} nearIds={nearIds} userLocation={here} seen={visits.seen} onSelect={select} onPickMany={setChoices} />
        <span className="absolute left-3 top-3 border border-border bg-panel px-2 py-1 text-[0.7rem] text-muted-foreground">
          {mapItems(shown, visits.seen).length} items
        </span>
        <Button variant="outline" size="sm" className="absolute right-3 top-3 bg-panel" onClick={nearMe}>
          <LocateFixed /> Near me
        </Button>
        {geoError && <p role="alert" className="absolute inset-x-3 top-14 border border-border bg-panel p-2 text-xs">{geoError}</p>}
        {choices && !selected && (
          <section className="absolute inset-x-0 bottom-0 z-10 max-h-[60%] overflow-y-auto border-t-2 border-accent bg-panel p-4" aria-label="Places here">
            <Button variant="ghost" size="icon" className="absolute right-2 top-2" onClick={() => setChoices(null)} aria-label="Close list"><X /></Button>
            <div className="eyebrow">{choices.length} items here</div>
            <ul className="mt-2">
              {choices.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => { setChoices(null); select(c.id) }} className="flex w-full cursor-pointer items-baseline gap-3 border-b border-land py-2 text-left">
                    <span className="eyebrow w-10 shrink-0">Ep {c.episode}</span>
                    <span className="font-display text-lg leading-tight">{c.title ?? c.name}</span>
                    {visits.isSeen(c) && <Check className="ml-auto size-4 shrink-0 self-center text-accent" aria-label="Visited" />}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {selected && <PlaceSheet stop={selected} stops={shown} visits={visits} onSelect={select} onClose={() => select(null)} />}
      </div>
    </div>
  )
}
