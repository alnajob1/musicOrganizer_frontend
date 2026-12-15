
import React, { useEffect, useState } from 'react'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'
import Spinner from 'react-bootstrap/Spinner'

import Sidebar from '../components/Sidebar'
import SongCard from '../components/SongCard'

import {
  getSongsAPI,
  getFavoritesAPI,
  deleteFavoriteAPI
} from '../services/apiServices'

export default function FavoritesPage() {

  const [songs, setSongs] = useState([])
  const [favorites, setFavorites] = useState([])

  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')

  const [loading, setLoading] = useState(true)

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  )

  const userId = currentUser?.id

  const styles = {
    page: {
      minHeight: '100vh',
      backgroundColor: '#0d141b',
      color: 'white'
    },

    main: {
      flex: 1,
      minWidth: 0
    },

    muted: {
      color: '#8996a5',
      fontSize: '13px'
    },

    outlineButton: {
      border: '1px solid #267a68',
      color: '#10b981'
    }
  }

  // Fetch Songs and Favorites
  const fetchFavorites = async () => {

    try {

      setLoading(true)

      if (!userId) {
        setSongs([])
        setFavorites([])
        return
      }

      const [songsResponse, favoritesResponse] = await Promise.all([
        getSongsAPI(userId),
        getFavoritesAPI(userId)
      ])

      setSongs(
        Array.isArray(songsResponse.data)
          ? songsResponse.data
          : []
      )

      setFavorites(
        Array.isArray(favoritesResponse.data)
          ? favoritesResponse.data
          : []
      )

    } catch (error) {

      console.log('Error fetching favorites:', error)

      alert('Unable to load favorite songs')

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    fetchFavorites()
  }, [userId])

  // Get Favorite Songs
  const favoriteSongs = songs.filter(song => {

    const isFavorite = favorites.some(
      favorite =>
        String(favorite.songId) === String(song.id)
    )

    const searchText = search.toLowerCase()

    const searchMatch =
      (song.songName || '').toLowerCase().includes(searchText) ||
      (song.artist || '').toLowerCase().includes(searchText) ||
      (song.album || '').toLowerCase().includes(searchText)

    const genreMatch =
      genre === 'All' || song.genre === genre

    return isFavorite && searchMatch && genreMatch

  })

  // Remove Favorite
  const handleFavorite = async (id) => {

    try {

      const selectedFavorite = favorites.find(
        favorite =>
          String(favorite.songId) === String(id)
      )

      if (!selectedFavorite) return

      await deleteFavoriteAPI(selectedFavorite.id)

      setFavorites(prevFavorites =>
        prevFavorites.filter(
          favorite =>
            String(favorite.id) !== String(selectedFavorite.id)
        )
      )

    } catch (error) {

      console.log('Favorite remove error:', error)

      alert('Unable to remove favorite')

    }

  }

  // Add to Playlist
  const handleAddToPlaylist = (song) => {
    alert(`${song.songName} - Add to Playlist`)
  }

  return (

    <div className="d-flex" style={styles.page}>

      <Sidebar />

      <div style={styles.main}>

        <Container fluid className="p-4">

          {/* Page Heading */}
          <div className="mb-4">

            <small style={styles.muted}>
              Dashboard / Favorites
            </small>

            <h3 className="fw-bold mt-2 mb-1">
              Favorite Songs
            </h3>

            <p style={styles.muted}>
              Your most loved tracks in one place
            </p>

          </div>

          {/* Search and Filters */}
          <Row className="align-items-center g-2 mb-4">

            <Col lg={3} md={6}>

              <input
                type="text"
                className="form-control"
                placeholder="Search favorites..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  backgroundColor: '#19232e',
                  border: '1px solid #35434e',
                  color: 'white'
                }}
              />

            </Col>

            <Col lg={3} md={6}>

              <select
                className="form-select"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                style={{
                  backgroundColor: '#19232e',
                  border: '1px solid #35434e',
                  color: 'white'
                }}
              >

                <option value="All">
                  Genre: All Genres
                </option>

                {[...new Set(
                  songs.map(song => song.genre).filter(Boolean)
                )].map(item => (

                  <option key={item} value={item}>
                    {item}
                  </option>

                ))}

              </select>

            </Col>

            <Col
              lg={6}
              className="d-flex justify-content-lg-end align-items-center gap-3"
            >

              <Button
                variant="outline-success"
                style={styles.outlineButton}
                onClick={() => window.print()}
              >

                <i className="bi bi-download me-2"></i>
                Export PDF

              </Button>

              <span
                className="badge rounded-pill p-2"
                style={{
                  backgroundColor: '#263541',
                  color: '#d5e2e9'
                }}
              >
                {favoriteSongs.length} Favorites
              </span>

            </Col>

          </Row>

          {/* Favorite Songs */}
          <Row className="g-3">

            {loading ? (

              <Col xs={12} className="text-center py-5">

                <Spinner animation="border" variant="success" />

                <p style={styles.muted} className="mt-3">
                  Loading favorite songs...
                </p>

              </Col>

            ) : favoriteSongs.length > 0 ? (

              favoriteSongs.map(song => (

                <Col lg={4} md={6} key={song.id}>

                  <SongCard
                    song={song}
                    variant="favorite"
                    onFavorite={handleFavorite}
                    onAdd={handleAddToPlaylist}
                  />

                </Col>

              ))

            ) : (

              <Col xs={12}>

                <div className="text-center py-5">

                  <i
                    className="bi bi-heart fs-1"
                    style={{ color: '#10b981' }}
                  ></i>

                  <h5 className="mt-3">
                    No favorite songs found
                  </h5>

                  <p style={styles.muted}>
                    Add songs to your favorites to see them here.
                  </p>

                </div>

              </Col>

            )}

          </Row>

        </Container>

      </div>

    </div>

  )
}
