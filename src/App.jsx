import { Routes, Route } from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import Register from './pages/Register'
import CalendarTracker from './pages/CalendarTracker'
import PlaylistPage from './pages/PlaylistPage'
import DashboardPage from './pages/DashboardPage'
import Login from './pages/Login'
import SongsPage from './pages/SongsPage'
import FavoritesPage from './pages/FavoritesPage'
import ProfilePage from './pages/ProfilePage'
import Pnf from './pages/Pnf'
function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/songs" element={<SongsPage />} />
      <Route path="/playlists" element={<PlaylistPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/calendar" element={<CalendarTracker />} />

      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/*" element={<Pnf/>}/>
    </Routes>
  )
}

export default App