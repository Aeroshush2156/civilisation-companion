import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anon = import.meta.env.VITE_SUPABASE_ANON

// Only the anon key ever reaches the browser. Without both values the app runs in demo mode.
export const supabase = url && anon ? createClient(url, anon) : null
export const isConfigured = Boolean(supabase)

const SIGNED_URL_SECONDS = 3600

// Clips sit in a private bucket; a signed URL is requested when a clip is played.
export async function getClipUrl(storagePath) {
  if (!supabase || !storagePath) return null
  const { data, error } = await supabase.storage.from('clips').createSignedUrl(storagePath, SIGNED_URL_SECONDS)
  if (error) throw error
  return data.signedUrl
}
