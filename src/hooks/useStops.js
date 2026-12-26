import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { flattenClips } from '@/lib/stops'
import { DEMO_STOPS } from '@/data/demoStops'

const COLUMNS = 'id, title, work_id, episode_number, start_s, end_s, storage_path, places(id, name, country, lat, lon, location_confidence, notes, visit_url, visit_kind), works(title, kind, creator, year_started, year_completed, circa, style, commissioner, medium, size, museum, visiting, contemporaries, sources, wikipedia_url, wikipedia_title, wikipedia_kind, work_suggestions!work_suggestions_work_id_fkey(id, position, title, creator, location, why, wikipedia_url, wikipedia_title, in_app_work_id))'

// Loads every clip with its place once (about 85 rows) so the map pans without more requests.
export function useStops() {
  const [state, setState] = useState({ stops: supabase ? [] : DEMO_STOPS, loading: Boolean(supabase), error: null })

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase.from('clips').select(COLUMNS).then(({ data, error }) => {
      if (cancelled) return
      if (error) setState({ stops: [], loading: false, error: error.message })
      else setState({ stops: flattenClips(data), loading: false, error: null })
    })
    return () => { cancelled = true }
  }, [])

  return state
}
