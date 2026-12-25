import { useState } from 'react'
import { Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PlaceSheet from '@/components/PlaceSheet'
import { episodeTitle } from '@/data/episodes'
import { seenCount } from '@/lib/visits'
import { clipLength, stopsForEpisode } from '@/lib/stops'

export default function EpisodePage({ stops, visits }) {
  const n = Number(useParams().n)
  const list = stopsForEpisode(stops, n)
  const [selectedId, setSelectedId] = useState(null)
  const count = seenCount(list, visits.seen)
  const selected = list.find((s) => s.id === selectedId) ?? null

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <header className="border-b border-border bg-panel px-4 pb-2 pt-[max(0.875rem,env(safe-area-inset-top))]">
        <Link to="/episodes" className="eyebrow">‹ Episodes</Link>
        <div className="eyebrow mt-1">Episode {n}</div>
        <h1 className="font-display text-2xl font-semibold tracking-wide">{episodeTitle(n)}</h1>
        <p className="text-xs text-muted-foreground">{count.seen} of {count.total} seen in real life</p>
      </header>
      <ul className="flex-1 overflow-y-auto pb-72">
        {list.length === 0 && <li className="p-4 text-sm text-muted-foreground">No places yet.</li>}
        {list.map((s, i) => (
          <li key={s.id}>
            <button type="button" onClick={() => setSelectedId(s.id)} className="flex w-full cursor-pointer items-baseline gap-3.5 border-b border-land px-4 py-3 text-left hover:bg-panel">
              <span className="w-9 text-right font-display text-xl font-semibold text-accent">{i + 1}</span>
              <span>
                <span className="block font-display text-lg font-semibold leading-tight">{s.name}</span>
                <span className="text-xs text-muted-foreground">{s.country} · {clipLength(s)} s clip</span>
              </span>
              {visits.isSeen(s) && <Check className="ml-auto size-4 shrink-0 self-center text-accent" aria-label="Seen" />}
            </button>
          </li>
        ))}
      </ul>
      {selected && <PlaceSheet stop={selected} stops={list} visits={visits} onSelect={setSelectedId} onClose={() => setSelectedId(null)} />}
    </div>
  )
}
