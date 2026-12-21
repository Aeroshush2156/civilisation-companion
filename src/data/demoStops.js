// Demo data so the app runs without Supabase. A handful of well-known landmarks, with no
// programme text and no clip files. The real list lives only in Supabase (see CLAUDE.md).
export const DEMO_STOPS = [
  { id: 'demo-1', placeId: 'dp1', episode: 1, name: 'Maison Carrée, Nîmes', country: 'France', lat: 43.8384, lon: 4.3561, confidence: 'high', notes: '', startS: 0, endS: 30, storagePath: null },
  { id: 'demo-2', placeId: 'dp2', episode: 1, name: 'Skellig Michael', country: 'Ireland', lat: 51.7714, lon: -10.5393, confidence: 'high', notes: '', startS: 40, endS: 70, storagePath: null },
  { id: 'demo-3', placeId: 'dp3', episode: 2, name: 'Chartres Cathedral', country: 'France', lat: 48.4476, lon: 1.4875, confidence: 'high', notes: '', startS: 0, endS: 45, storagePath: null },
  { id: 'demo-4', placeId: 'dp4', episode: 5, name: 'Sistine Chapel', country: 'Vatican City', lat: 41.9029, lon: 12.4545, confidence: 'high', notes: '', startS: 0, endS: 40, storagePath: null },
  { id: 'demo-5', placeId: 'dp5', episode: 7, name: 'Palace of Versailles', country: 'France', lat: 48.8049, lon: 2.1204, confidence: 'high', notes: '', startS: 0, endS: 40, storagePath: null },
]
