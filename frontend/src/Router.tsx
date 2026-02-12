import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

// Pages (lazy loaded)
const MapPage = lazy(() => import('./pages/Map'))
const LeaderboardPage = lazy(() => import('./pages/Leaderboard'))
const ProfilePage = lazy(() => import('./pages/Profile'))
const NFTGalleryPage = lazy(() => import('./pages/NFTGallery'))

// Loading component
const Loading = () => (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary to-secondary">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
      <p className="text-white mt-4">Loading...</p>
    </div>
  </div>
)

export default function AppRouter(): JSX.Element {
  return (
    <Router>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<MapPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/profile/:walletAddress" element={<ProfilePage />} />
          <Route path="/nfts" element={<NFTGalleryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  )
}
