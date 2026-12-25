import { Link } from 'react-router-dom'
import { seenCount } from '@/lib/visits'
import { EPISODES } from '@/data/episodes'

export default function EpisodesPage({ stops, visits }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="border-b border-border bg-panel px-4 pb-2 pt-[max(0.875rem,env(safe-area-inset-top))]">
        <div className="eyebrow">13 episodes</div>
        <h1 className="font-display text-3xl font-semibold tracking-wide">Episodes</h1>
      </header>
      <ul className="flex-1 overflow-y-auto">
        {EPISODES.map((title, i) => (
          <li key={title}>
            <Link to={`/episodes/${i + 1}`} className="flex items-baseline gap-3.5 border-b border-land px-4 py-3 hover:bg-panel">
              <span className="w-9 text-right font-display text-3xl font-semibold text-accent">{i + 1}</span>
              <span>
                <span className="block font-display text-xl font-semibold leading-tight">{title}</span>
                <span className="text-xs text-muted-foreground">{(() => { const c = seenCount(stops.filter((s) => s.episode === i + 1), visits.seen); return `${c.total} items · ${c.seen} visited` })()}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
