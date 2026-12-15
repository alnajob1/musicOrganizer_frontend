
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Spinner from 'react-bootstrap/Spinner'

import Sidebar from '../components/Sidebar'
import DashboardCharts from '../components/DashboardCharts'

import {
  getSongsAPI,
  getPlaylistsAPI
} from '../services/apiServices'

export default function DashboardPage() {

  const navigate = useNavigate()

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  )

  const userId = currentUser?.id

  const [songs, setSongs] = useState([])
  const [playlists, setPlaylists] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {

    try {

      if (!userId) {
        setLoading(false)
        return
      }

      const [songResponse, playlistResponse] = await Promise.all([
        getSongsAPI(userId),
        getPlaylistsAPI(userId)
      ])

      setSongs(songResponse.data || [])
      setPlaylists(playlistResponse.data || [])

    } catch (error) {

      console.log('Dashboard fetch error:', error)
      alert('Unable to load dashboard data')

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [userId])

  // Convert Duration into Seconds
  const getDurationInSeconds = (duration) => {

    if (!duration) return 0

    if (typeof duration === 'number') return duration

    const parts = String(duration).split(':').map(Number)

    if (parts.some(part => Number.isNaN(part))) return 0

    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2]
    }

    if (parts.length === 2) {
      return parts[0] * 60 + parts[1]
    }

    return parts[0] || 0
  }

  // Calculate Total Duration
  const totalSeconds = songs.reduce((total, song) => {
    return total + getDurationInSeconds(song.duration)
  }, 0)

  const totalHours = (totalSeconds / 3600).toFixed(1)

  // Unique Artists
  const uniqueArtists = new Set(
    songs
      .map(song => song.artist?.trim())
      .filter(Boolean)
      .map(artist => artist.toLowerCase())
  )

  // Statistics
  const statistics = [
    {
      title: 'Total Songs',
      value: songs.length,
      subtitle: 'Songs in your library',
      icon: 'bi-music-note-beamed'
    },
    {
      title: 'Active Playlists',
      value: playlists.length,
      subtitle: 'Your created playlists',
      icon: 'bi-collection-play'
    },
    {
      title: 'Total Duration',
      value: `${totalHours} hrs`,
      subtitle: 'Across your music library',
      icon: 'bi-headphones'
    },
    {
      title: 'Artists Collected',
      value: uniqueArtists.size,
      subtitle: 'Unique artists',
      icon: 'bi-people'
    }
  ]

  // Recently Added Songs - Newest First
  const recentSongs = [...songs]
    .sort((a, b) => {

      const dateA = new Date(
        a.createdAt || a.addedAt || 0
      ).getTime()

      const dateB = new Date(
        b.createdAt || b.addedAt || 0
      ).getTime()

      return dateB - dateA
    })
    .slice(0, 4)

  // Display Added Date
  const getAddedDate = (song) => {

    const date = song.createdAt || song.addedAt

    if (!date) return 'Recently added'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Recently added'
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  // Inline Styles
  const styles = {

    page: {
      minHeight: '100vh',
      backgroundColor: '#0d141b',
      color: 'white'
    },

    main: {
      flex: 1,
      minWidth: 0,
      backgroundColor: '#0d141b'
    },

    heading: {
      color: 'white',
      fontSize: '24px',
      fontWeight: 'bold'
    },

    muted: {
      color: '#8996a5',
      fontSize: '12px'
    },

    card: {
      backgroundColor: '#1b2735',
      border: '1px solid #293a4b',
      borderRadius: '10px',
      color: 'white'
    },

    statIcon: {
      width: '45px',
      height: '45px',
      minWidth: '45px',
      borderRadius: '50%',
      backgroundColor: '#16483f',
      color: '#10b981',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px'
    },

    greenButton: {
      backgroundColor: '#10b981',
      border: 'none',
      color: 'white'
    },

    tableRow: {
      borderBottom: '1px solid #35434e'
    }
  }

  return (

    <div className="d-flex" style={styles.page}>

      <Sidebar />

      <div style={styles.main}>

        <Container fluid className="p-4">

          {/* Welcome Section */}
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

            <div>

              <small style={styles.muted}>
                Dashboard / Overview
              </small>

              <h3 style={styles.heading} className="mt-2 mb-1">
                Welcome Back, {currentUser?.name || 'User'}!
              </h3>

              <p style={styles.muted} className="mb-0">
                Here's what's happening with your music library today.
              </p>

            </div>

            <Button
              style={styles.greenButton}
              onClick={() => navigate('/songs')}
            >
              <i className="bi bi-plus-lg me-2"></i>
              Add New Song
            </Button>

          </div>

          {loading ? (

            <div className="text-center py-5">
              <Spinner animation="border" variant="success" />
              <p className="text-secondary mt-2">
                Loading dashboard...
              </p>
            </div>

          ) : (

            <>

              {/* Statistics Cards */}
              <Row className="g-3 mb-4">

                {statistics.map((item, index) => (

                  <Col xl={3} sm={6} key={index}>

                    <Card style={styles.card} className="h-100">

                      <Card.Body className="d-flex align-items-center gap-3">

                        <div style={styles.statIcon}>
                          <i className={`bi ${item.icon}`}></i>
                        </div>

                        <div>

                          <h4 className="fw-bold mb-0">
                            {item.value}
                          </h4>

                          <div style={{ fontSize: '13px' }}>
                            {item.title}
                          </div>

                          <small style={styles.muted}>
                            {item.subtitle}
                          </small>

                        </div>

                      </Card.Body>

                    </Card>

                  </Col>

                ))}

              </Row>

              {/* Recharts */}
              <DashboardCharts
                songs={songs}
                playlists={playlists}
              />

              {/* Recently Added Songs */}
              <Card style={styles.card}>

                <Card.Body className="p-3">

                  <div className="d-flex justify-content-between align-items-center mb-3">

                    <h6 className="fw-semibold mb-0">
                      Recently Added Songs
                    </h6>

                    <Button
                      variant="link"
                      className="text-success text-decoration-none p-0"
                      onClick={() => navigate('/songs')}
                    >
                      View All Songs
                      <i className="bi bi-arrow-right ms-2"></i>
                    </Button>

                  </div>

                  <div className="table-responsive">

                    <table
                      className="table table-borderless align-middle mb-0"
                      style={{ color: 'white' }}
                    >

                      <thead>
                        <tr style={styles.tableRow}>
                          <th style={styles.muted}>SONG</th>
                          <th style={styles.muted}>ARTIST</th>
                          <th style={styles.muted}>ALBUM</th>
                          <th style={styles.muted}>DURATION</th>
                          <th style={styles.muted}>ADDED DATE</th>
                          <th></th>
                        </tr>
                      </thead>

                      <tbody>

                        {recentSongs.length > 0 ? (

                          recentSongs.map(song => (

                            <tr key={song.id} style={styles.tableRow}>

                              <td>
                                <div className="d-flex align-items-center gap-2">

                                  <img
                                    src={
                                      song.coverImage ||
                                      'https://picsum.photos/100?random=21'
                                    }
                                    alt={song.songName}
                                    style={{
                                      width: '35px',
                                      height: '35px',
                                      borderRadius: '6px',
                                      objectFit: 'cover'
                                    }}
                                  />

                                  <span style={{ fontSize: '13px' }}>
                                    {song.songName}
                                  </span>

                                </div>
                              </td>

                              <td style={{ fontSize: '12px', color: '#aab5c0' }}>
                                {song.artist}
                              </td>

                              <td style={{ fontSize: '12px', color: '#aab5c0' }}>
                                {song.album}
                              </td>

                              <td style={{ fontSize: '12px', color: '#aab5c0' }}>
                                {song.duration}
                              </td>

                              <td style={{ fontSize: '12px', color: '#aab5c0' }}>
                                {getAddedDate(song)}
                              </td>

                              <td>
                                <Button
                                  variant="link"
                                  className="text-secondary p-0"
                                  onClick={() => navigate('/songs')}
                                >
                                  <i className="bi bi-play"></i>
                                </Button>
                              </td>

                            </tr>

                          ))

                        ) : (

                          <tr>
                            <td
                              colSpan="6"
                              className="text-center text-secondary py-4"
                            >
                              No songs added yet. Start building your music library!
                            </td>
                          </tr>

                        )}

                      </tbody>

                    </table>

                  </div>

                </Card.Body>

              </Card>

            </>

          )}

        </Container>

      </div>

    </div>

  )
}
