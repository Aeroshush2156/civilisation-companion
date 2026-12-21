import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { useStops } from '@/hooks/useStops'
import TabBar from '@/components/TabBar'
import MapPage from '@/pages/MapPage'
import EpisodesPage from '@/pages/EpisodesPage'
import EpisodePage from '@/pages/EpisodePage'
import SignInPage from '@/pages/SignInPage'

function Shell() {
  const { stops, loading, error } = useStops()
  return (
    <>
      {(loading || error) && (
        <p role="status" className="bg-panel px-4 py-2 text-xs text-muted-foreground">
          {error ? `Could not load places: ${error}` : 'Loading places…'}
        </p>
      )}
      <Routes>
        <Route path="/" element={<MapPage stops={stops} />} />
        <Route path="/episodes" element={<EpisodesPage stops={stops} />} />
        <Route path="/episodes/:n" element={<EpisodePage stops={stops} />} />
      </Routes>
      <TabBar />
    </>
  )
}

function Gate() {
  const { session, loading, demo } = useAuth()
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
