import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, ExternalLink, Navigation, Play, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PlayerOverlay from '@/components/PlayerOverlay'
import { episodeTitle } from '@/data/episodes'
import { directionsUrl } from '@/lib/googleMaps'
import { clipLength, neighbours } from '@/lib/stops'
import { workFacts } from '@/lib/facts'
import { visitLink } from '@/lib/visitLink'
import { wikipediaLink } from '@/lib/wikipediaLink'
import { stopForSuggestion } from '@/lib/similar'

export default function PlaceSheet({ stop, stops, visits, onSelect, onClose }) {
  const [playing, setPlaying] = useState(false)
  const { prev, next } = neighbours(stops, stop.id)
  const facts = workFacts(stop.work)
  const seen = visits.isSeen(stop)
  const link = directionsUrl(stop.lat, stop.lon)
  const wiki = wikipediaLink({ url: stop.work?.wikipediaUrl, title: stop.work?.wikipediaTitle, kind: stop.work?.wikipediaKind })
  const similar = stop.work?.similar ?? []
  const visit = visitLink({ url: stop.visitUrl, kind: stop.visitKind })

  const go = (target) => { setPlaying(false); onSelect(target.id) }

  return (
    <section className="absolute inset-x-0 bottom-0 z-10 border-t-2 border-accent bg-panel p-4 shadow-[0_-8px_24px_rgba(0,0,0,0.45)]" aria-label="Place">
      <Button variant="ghost" size="icon" className="absolute right-2 top-2" onClick={onClose} aria-label="Close place"><X /></Button>
      <div className="eyebrow">Episode {stop.episode} · {episodeTitle(stop.episode)}</div>
      <h2 className="mt-1 pr-10 font-display text-2xl font-semibold leading-tight">{stop.name}</h2>
      {stop.title && <p className="mt-1 pr-10 italic text-foreground/90">{stop.title}</p>}
      <p className="text-xs tracking-wide text-muted-foreground">
        {stop.country}
        {stop.confidence && stop.confidence !== 'high' && <span className="eyebrow ml-2">location {stop.confidence} confidence</span>}
      </p>
      {stop.notes && <p className="mt-2 max-h-24 overflow-y-auto text-sm leading-snug text-foreground/80">{stop.notes}</p>}
      {(facts.length > 0 || wiki) && (
        <details open className="mt-2 border-t border-border pt-2">
          <summary className="eyebrow cursor-pointer">Facts</summary>
          {facts.length > 0 && <dl className="mt-2 grid max-h-32 grid-cols-[auto_1fr] gap-x-3 gap-y-1 overflow-y-auto text-sm leading-snug">
            {facts.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>}
          {wiki && (
            <a href={wiki.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm underline underline-offset-2"><ExternalLink className="size-3.5" aria-hidden /> {wiki.label}</a>
          )}
        </details>
      )}
      {similar.length > 0 && (
        <details className="mt-2 border-t border-border pt-2">
          <summary className="eyebrow cursor-pointer">Explore similar</summary>
          <ul className="mt-2 max-h-48 space-y-3 overflow-y-auto text-sm leading-snug">
            {similar.map((s) => {
              const inApp = stopForSuggestion(stops, s)
              return (
                <li key={s.id}>
                  <div className="font-semibold">{s.title}{s.creator && <span className="font-normal text-muted-foreground"> · {s.creator}</span>}</div>
                  <div className="text-muted-foreground">{s.location}</div>
                  <div className="text-foreground/85">{s.why}</div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                    {s.wiki && <a href={s.wiki.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-2"><ExternalLink className="size-3.5" aria-hidden /> Wikipedia</a>}
                    {inApp && <button type="button" onClick={() => go(inApp)} className="cursor-pointer underline underline-offset-2">In your app: Episode {inApp.episode}</button>}
                  </div>
                </li>
              )
            })}
          </ul>
        </details>
      )}
      <button
        type="button"
        onClick={() => setPlaying(true)}
        className="my-3 flex h-28 w-full cursor-pointer items-center justify-center gap-3 border border-border bg-black/50 text-sm uppercase tracking-[0.12em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Play aria-hidden /> Play clip · {clipLength(stop)} s
      </button>
      <Button variant={seen ? 'default' : 'outline'} className="mb-2 w-full" aria-pressed={seen} onClick={() => visits.toggle(stop)}>
        <Check /> {seen ? 'Visited' : 'Mark as visited'}
      </Button>
      {visit && (
        <Button asChild variant="outline" className="mb-2 w-full">
          <a href={visit.url} target="_blank" rel="noopener noreferrer"><ExternalLink /> {visit.label}</a>
        </Button>
      )}
      {visits.error && <p role="alert" className="mb-2 text-xs text-destructive">Could not save: {visits.error}</p>}
      <div className="flex gap-2">
        <Button variant="outline" className="min-w-0 flex-1 px-2" disabled={!prev} onClick={() => go(prev)}><ChevronLeft /> Prev</Button>
        {link ? (
          <Button asChild className="min-w-0 flex-[2] px-2"><a href={link} target="_blank" rel="noopener noreferrer"><Navigation /> Google Maps</a></Button>
        ) : (
          <Button className="flex-[2]" disabled>No location yet</Button>
        )}
        <Button variant="outline" className="min-w-0 flex-1 px-2" disabled={!next} onClick={() => go(next)}>Next <ChevronRight /></Button>
      </div>
      {playing && <PlayerOverlay stop={stop} onClose={() => setPlaying(false)} />}
    </section>
  )
}
