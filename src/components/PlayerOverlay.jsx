import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { getClipUrl } from '@/lib/supabase'
import { fullSeriesUrl } from '@/lib/fullSeries'
import { Button } from '@/components/ui/button'

// Playing a clip takes over the whole screen (docs/design.md, Clip playback).
export default function PlayerOverlay({ stop, onClose }) {
  const [state, setState] = useState({ url: null, error: null })

  useEffect(() => {
    let cancelled = false
    getClipUrl(stop.storagePath)
      .then((url) => !cancelled && setState({ url, error: url ? null : 'No clip file in demo mode.' }))
      .catch(() => !cancelled && setState({ url: null, error: 'Could not load this clip. Check your connection and try again.' }))
    return () => { cancelled = true }
  }, [stop.storagePath])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black" role="dialog" aria-label={`Clip: ${stop.name}`}>
      <div className="flex items-center justify-between p-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="min-w-0">
          <div className="eyebrow">Episode {stop.episode}</div>
          <div className="truncate font-display text-xl">{stop.name}</div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close player"><X /></Button>
      </div>
      <div className="flex flex-1 items-center justify-center">
        {state.url ? (
          <video src={state.url} className="max-h-full w-full" controls autoPlay playsInline />
        ) : (
          <p className="px-6 text-center text-muted-foreground">{state.error ?? 'Loading clip…'}</p>
        )}
      </div>
      <p className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center text-sm text-muted-foreground">
        Excerpt only.{' '}
        <a className="underline" href={fullSeriesUrl()} target="_blank" rel="noopener noreferrer">
          Find the full series to watch or buy
        </a>
      </p>
    </div>
  )
}
