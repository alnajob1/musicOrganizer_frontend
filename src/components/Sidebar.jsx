import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || 'null')
    } catch {
      return null
    }
  })

  useEffect(() => {
    const updateUser = () => {
      try {
        setCurrentUser(
          JSON.parse(localStorage.getItem('currentUser') || 'null')
        )
      } catch {
        setCurrentUser(null)
      }
    }

    window.addEventListener('userUpdated', updateUser)

    return () => {
      window.removeEventListener('userUpdated', updateUser)
    }
  }, [location.pathname])

  const username = currentUser?.name || 'User'

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    navigate('/login')
  }

  const navItems = [
    { path: '/dashboard', icon: 'bi-house-door', label: 'Dashboard' },
    { path: '/songs', icon: 'bi-music-note-list', label: 'Songs Library' },
    { path: '/playlists', icon: 'bi-collection-play', label: 'Playlists' },
    { path: '/favorites', icon: 'bi-heart', label: 'Favorites' },
    { path: '/calendar', icon: 'bi-calendar-event', label: 'Calendar Tracker' },
    { path: '/profile', icon: 'bi-person', label: 'My Profile' }
  ]

  return (
    <Container
      fluid
      className="d-flex flex-column p-3"
      style={{
        width: '245px',
        minWidth: '245px',
        minHeight: '100vh',
        backgroundColor: '#101820',
        borderRight: '1px solid #263640'
      }}
    >
      {/* Sogni Logo */}
      <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom border-secondary">
        <i
          className="bi bi-music-note-beamed fs-2"
          style={{ color: '#10B981' }}
        ></i>

        <div>
          <h4 className="fw-bold mb-0">
            <span style={{ color: '#00FF7F' }}>S</span>
            <span style={{ color: '#00E676' }}>o</span>
            <span style={{ color: '#00C853' }}>g</span>
            <span style={{ color: '#69F0AE' }}>n</span>
            <span style={{ color: '#A5D6A7' }}>i</span>
          </h4>

          <small className="text-secondary">
            Music Playlist Organizer
          </small>
        </div>
      </div>

      {/* Navigation */}
      <Nav className="flex-column gap-2">
        {navItems.map((item) => (
          <Nav.Link
            key={item.path}
            as={Link}
            to={item.path}
            className={`sidebar-link ${
              location.pathname === item.path ? 'active' : ''
            }`}
          >
            <i className={`bi ${item.icon} me-3`}></i>
            {item.label}
          </Nav.Link>
        ))}
      </Nav>

      {/* User Section */}
      <div className="mt-auto pt-3 border-top border-secondary">
        <div className="d-flex align-items-center gap-3 mb-3">
          {currentUser?.profileImage ? (
            <img
              src={currentUser.profileImage}
              alt="Profile"
              className="rounded-circle"
              style={{
                width: '48px',
                height: '48px',
                objectFit: 'cover',
                border: '2px solid #10B981',
                flexShrink: 0
              }}
            />
          ) : (
            <div
              className="rounded-circle d-flex justify-content-center align-items-center"
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#263b45',
                color: '#69F0AE',
                fontSize: '25px',
                border: '2px solid #10B981',
                flexShrink: 0
              }}
            >
              <i className="bi bi-person-fill"></i>
            </div>
          )}

          <div style={{ minWidth: 0 }}>
            <p
              className="text-light fw-semibold mb-0 text-truncate"
              title={username}
            >
              {username}
            </p>

            <small className="text-secondary">
              Music Lover
            </small>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="sidebar-link d-block w-100 text-start border-0 bg-transparent"
        >
          <i className="bi bi-box-arrow-right me-3"></i>
          Logout
        </button>
      </div>
    </Container>
  )
}