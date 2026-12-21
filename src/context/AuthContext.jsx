import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, isConfigured } from '@/lib/supabase'

const AuthContext = createContext({ session: null, loading: false, demo: true })

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(isConfigured)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  return <AuthContext.Provider value={{ session, loading, demo: !isConfigured }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

export function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } })
}

export function signOut() {
  return supabase.auth.signOut()
}
