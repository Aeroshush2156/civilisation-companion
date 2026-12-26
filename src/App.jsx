import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { useStops } from '@/hooks/useStops'
import { useVisits } from '@/hooks/useVisits'
import TabBar from '@/components/TabBar'
import MapPage from '@/pages/MapPage'
import EpisodesPage from '@/pages/EpisodesPage'
import EpisodePage from '@/pages/EpisodePage'
import SignInPage from '@/pages/SignInPage'
import { PrivacyPage, TermsPage } from '@/pages/LegalPages'
import FeedbackPage from '@/pages/FeedbackPage'

function Shell() {
  const { stops, loading, error } = useStops()
  const visits = useVisits()
  return (
    <>
      {(loading || error) && (
        <p role="status" className="bg-panel px-4 py-2 text-xs text-muted-foreground">
          {error ? `Could not load places: ${error}` : 'Loading places…'}
        </p>
      )}
      <Routes>
        <Route path="/" element={<MapPage stops={stops} visits={visits} />} />
        <Route path="/episodes" element={<EpisodesPage stops={stops} visits={visits} />} />
        <Route path="/episodes/:n" element={<EpisodePage stops={stops} visits={visits} />} />
        <Route path="/feedback" element={<FeedbackPage />} />
      </Routes>
      <TabBar />
    </>
  )
}

function Gate() {
  const { session, loading, demo } = useAuth()
  const { pathname } = useLocation()
  // Privacy and terms must open without signing in (Google's consent screen links to them).
  if (pathname === '/privacy') return <PrivacyPage />
  if (pathname === '/terms') return <TermsPage />
  if (loading) return null
  if (!demo && !session) return <SignInPage />
  return <Shell />
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="flex h-full flex-col">
          <Gate />
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}
