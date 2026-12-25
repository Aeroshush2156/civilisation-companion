import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { isSeen, seenKey, seenKeysFromRows } from '@/lib/visits'

// The signed-in user's "seen in real life" ticks. Without Supabase (demo mode) they live in memory only.
export function useVisits() {
  const [seen, setSeen] = useState(new Set())
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase.from('visits').select('work_id, clip_id').then(({ data, error }) => {
      if (cancelled) return
      if (error) setError(error.message)
      else setSeen(seenKeysFromRows(data))
    })
    return () => { cancelled = true }
  }, [])

  const toggle = useCallback(async (stop) => {
    const key = seenKey(stop)
    const was = seen.has(key)
    const apply = (on) => setSeen((prev) => { const next = new Set(prev); on ? next.add(key) : next.delete(key); return next })
    apply(!was)
    if (!supabase) return
    const column = stop.workId ? 'work_id' : 'clip_id'
    const id = stop.workId ?? stop.id
    const { error } = was
      ? await supabase.from('visits').delete().eq(column, id)
      : await supabase.from('visits').insert({ [column]: id })
    if (error) { apply(was); setError(error.message) }
  }, [seen])

  return { seen, error, toggle, isSeen: (stop) => isSeen(seen, stop) }
}
