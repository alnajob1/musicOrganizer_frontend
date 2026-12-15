
import React, { useEffect, useState } from 'react'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'
import Spinner from 'react-bootstrap/Spinner'

import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

import Sidebar from '../components/Sidebar'
import SongCard from '../components/SongCard'
import AddEditSongModal from '../components/AddEditSongModal'

import {
  getSongsAPI,
  addSongAPI,
  updateSongAPI,
  deleteSongAPI,
  addActivityAPI,
  getFavoritesAPI,
  addFavoriteAPI,
  deleteFavoriteAPI
} from '../services/apiServices'

// Cloudinary Configuration

const CLOUD_NAME = 'hydja3lj'
const UPLOAD_PRESET = 'musicAppFront'

export default function SongsPage() {

  const [songs, setSongs] = useState([])
  const [favorites, setFavorites] = useState([])

  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')
  const [artist, setArtist] = useState('All')
  const [album, setAlbum] = useState('All')

  const [currentPage, setCurrentPage] = useState(1)
  const songsPerPage = 6

  const [showModal, setShowModal] = useState(false)
  const [editSong, setEditSong] = useState(null)

  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)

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

    greenButton: {
      backgroundColor: '#10b981',
      border: '1px solid #10b981',
      color: 'white'
    },

    input: {
      backgroundColor: '#19232e',
      border: '1px solid #35434e',
      color: 'white'
    }

  }

  // Fetch Songs and Favorites
  const fetchData = async () => {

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

      console.log('Error fetching songs:', error)
      alert('Unable to load songs')

    } finally {

      setLoading(false)

    }

  }

  useEffect(() => {
    fetchData()
  }, [userId])

  // Add Song
  const handleAddSong = () => {

    setEditSong(null)
    setShowModal(true)

  }

  // Edit Song
  const handleEditSong = (song) => {

    setEditSong(song)
    setShowModal(true)

  }

  // Save Song
  const handleSaveSong = async (data) => {

    try {

      if (!userId) {
        alert('Please login first')
        return
      }

      if (editSong) {

        const response = await updateSongAPI(
          editSong.id,
          data
        )

        setSongs(prevSongs =>
          prevSongs.map(song =>
            String(song.id) === String(editSong.id)
              ? { ...song, ...response.data }
              : song
          )
        )

        alert('Song updated successfully')

      } else {

        const response = await addSongAPI({

          ...data,

          userId: userId,

          createdAt: new Date().toISOString()

        })

        setSongs(prevSongs => [
          ...prevSongs,
          response.data
        ])

        // Add complete song activity to Calendar
        const now = new Date()
        const localDate = [
          now.getFullYear(),
          String(now.getMonth() + 1).padStart(2, '0'),
          String(now.getDate()).padStart(2, '0')
        ].join('-')

        await addActivityAPI({
          userId: userId,
          type: 'song',
          songId: response.data.id,
          name: response.data.songName || data.songName,
          artist: response.data.artist || data.artist || '',
          duration: response.data.duration || data.duration || '00:00',
          time: now.toLocaleTimeString(),
          date: localDate
        })

        alert('Song added successfully')

      }

      setShowModal(false)
      setEditSong(null)

    } catch (error) {

      console.log('Save song error:', error)
      alert('Unable to save song')

    }

  }

  // Delete Song
  const handleDeleteSong = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this song?'
    )

    if (!confirmDelete) return

    try {

      await deleteSongAPI(id)

      // Remove related favorite records also
      const relatedFavorites = favorites.filter(
        favorite =>
          String(favorite.songId) === String(id)
      )

      await Promise.all(
        relatedFavorites.map(favorite =>
          deleteFavoriteAPI(favorite.id)
        )
      )

      setSongs(prevSongs =>
        prevSongs.filter(
          song => String(song.id) !== String(id)
        )
      )

      setFavorites(prevFavorites =>
        prevFavorites.filter(
          favorite =>
            String(favorite.songId) !== String(id)
        )
      )

      alert('Song deleted successfully')

    } catch (error) {

      console.log('Delete song error:', error)
      alert('Unable to delete song')

    }

  }

  // Add / Remove Favorite
  const handleFavorite = async (id) => {

    try {

      if (!userId) {
        alert('Please login first')
        return
      }

      const selectedSong = songs.find(
        song => String(song.id) === String(id)
      )

      if (!selectedSong) return

      const existingFavorite = favorites.find(
        favorite =>
          String(favorite.songId) === String(id)
      )

      if (existingFavorite) {

        await deleteFavoriteAPI(existingFavorite.id)

        setFavorites(prevFavorites =>
          prevFavorites.filter(
            favorite =>
              String(favorite.id) !== String(existingFavorite.id)
          )
        )

      } else {

        const response = await addFavoriteAPI({

          userId: userId,

          songId: selectedSong.id,

          createdAt: new Date().toISOString()

        })

        setFavorites(prevFavorites => [
          ...prevFavorites,
          response.data
        ])

      }

    } catch (error) {

      console.log('Favorite error:', error)
      alert('Unable to update favorite')

    }

  }

  // Add to Playlist
  const handleAddToPlaylist = (song) => {

    alert(`${song.songName} - Add to Playlist`)

  }

  // Export All Songs PDF
  const downloadPDF = async () => {

    try {

      if (songs.length === 0) {
        alert('No songs available to export')
        return
      }

      const element = document.getElementById('songs-pdf')

      if (!element) {
        alert('PDF content not found')
        return
      }

      setExporting(true)

      // Convert HTML content into canvas
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        windowWidth: element.scrollWidth
      })

      // Canvas to image URL
      const imageURL = canvas.toDataURL('image/png')

      // Create PDF
      const pdf = new jsPDF('p', 'mm', 'a4')

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()

      const imageHeight = (canvas.height * pdfWidth) / canvas.width

      let heightLeft = imageHeight
      let position = 0

      // Add first page
      pdf.addImage(
        imageURL,
        'PNG',
        0,
        position,
        pdfWidth,
        imageHeight
      )

      heightLeft -= pdfHeight

      // Add remaining pages
      while (heightLeft > 0) {

        position = heightLeft - imageHeight

        pdf.addPage()

        pdf.addImage(
          imageURL,
          'PNG',
          0,
          position,
          pdfWidth,
          imageHeight
        )

        heightLeft -= pdfHeight

      }

      // Validate Cloudinary configuration
      if (
        CLOUD_NAME === 'your_cloudinary_cloud_name' ||
        UPLOAD_PRESET === 'your_unsigned_upload_preset'
      ) {
        alert('Please add your Cloudinary Cloud Name and Unsigned Upload Preset in SongsPage.jsx')
        return
      }

      // Convert PDF into Blob
      const pdfBlob = pdf.output('blob')

      // Upload PDF to Cloudinary
      const formData = new FormData()
      formData.append('file', pdfBlob, 'Sogni-All-Songs.pdf')
      formData.append('upload_preset', UPLOAD_PRESET)

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/raw/upload`,
        {
          method: 'POST',
          body: formData
        }
      )

      const cloudinaryData = await response.json()

      if (!response.ok) {
        throw new Error(
          cloudinaryData.error?.message || 'Cloudinary upload failed'
        )
      }

      // Download PDF after successful Cloudinary upload
      pdf.save('Sogni-All-Songs.pdf')

      // Download date and time
      const timeZone = new Date()
      const formattedDate =
        `${timeZone.toLocaleDateString()}, ${timeZone.toLocaleTimeString()}`

      console.log('PDF downloaded successfully')
      console.log('Download date:', formattedDate)
      console.log('Cloudinary PDF URL:', cloudinaryData.secure_url)

      alert('PDF downloaded  successfully!')

    } catch (error) {

      console.log('PDF Export Error:', error)
      alert('Unable to export PDF')

    } finally {

      setExporting(false)

    }

  }

  // Filter Songs
  const filteredSongs = songs.filter(song => {

    const searchText = search.toLowerCase()

    const searchMatch =
      (song.songName || '').toLowerCase().includes(searchText) ||
      (song.artist || '').toLowerCase().includes(searchText) ||
      (song.album || '').toLowerCase().includes(searchText)

    const genreMatch =
      genre === 'All' || song.genre === genre

    const artistMatch =
      artist === 'All' || song.artist === artist

    const albumMatch =
      album === 'All' || song.album === album

    return searchMatch && genreMatch && artistMatch && albumMatch

  })

  // Pagination
  const totalPages = Math.ceil(
    filteredSongs.length / songsPerPage
  )

  const indexOfLastSong = currentPage * songsPerPage
  const indexOfFirstSong = indexOfLastSong - songsPerPage

  const currentSongs = filteredSongs.slice(
    indexOfFirstSong,
    indexOfLastSong
  )

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [search, genre, artist, album])

  return (

    <div className="d-flex" style={styles.page}>

      <Sidebar />

      <div style={styles.main}>

        <Container fluid className="p-4">

          {/* Heading */}
          <div className="mb-4">

            <small style={styles.muted}>
              Dashboard / Songs Library
            </small>

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

              <div>
                <h3 className="fw-bold mt-2 mb-1">
                  Songs Library
                </h3>

                <p style={styles.muted}>
                  Manage and organize your music collection
                </p>
              </div>

              {/* Export PDF Button */}
              <Button
                variant="outline-success"
                onClick={downloadPDF}
                disabled={exporting || songs.length === 0}
              >
                <i className="bi bi-file-earmark-pdf me-2"></i>
                {exporting ? 'Exporting...' : 'Export PDF'}
              </Button>

            </div>

          </div>

          {/* Search and Add */}
          <Row className="g-3 mb-4 align-items-center">

            <Col lg={4} md={6}>

              <input
                type="text"
                className="form-control"
                placeholder="Search songs, artists, albums..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={styles.input}
              />

            </Col>

            <Col lg={2} md={6}>

              <select
                className="form-select"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                style={styles.input}
              >

                <option value="All">All Genres</option>

                {[...new Set(
                  songs.map(song => song.genre).filter(Boolean)
                )].map(item => (

                  <option key={item} value={item}>
                    {item}
                  </option>

                ))}

              </select>

            </Col>

            <Col lg={2} md={6}>

              <select
                className="form-select"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                style={styles.input}
              >

                <option value="All">All Artists</option>

                {[...new Set(
                  songs.map(song => song.artist).filter(Boolean)
                )].map(item => (

                  <option key={item} value={item}>
                    {item}
                  </option>

                ))}

              </select>

            </Col>

            <Col lg={2} md={6}>

              <select
                className="form-select"
                value={album}
                onChange={(e) => setAlbum(e.target.value)}
                style={styles.input}
              >

                <option value="All">All Albums</option>

                {[...new Set(
                  songs.map(song => song.album).filter(Boolean)
                )].map(item => (

                  <option key={item} value={item}>
                    {item}
                  </option>

                ))}

              </select>

            </Col>

            <Col lg={2}>

              <Button
                className="w-100"
                style={styles.greenButton}
                onClick={handleAddSong}
              >

                <i className="bi bi-plus-lg me-2"></i>
                Add Song

              </Button>

            </Col>

          </Row>

          {/* Song Count */}
          <div className="mb-3">

            <span style={styles.muted}>
              Showing {filteredSongs.length} songs
            </span>

          </div>

          {/* Songs */}
          <Row className="g-3">

            {loading ? (

              <Col xs={12} className="text-center py-5">

                <Spinner animation="border" variant="success" />

                <p style={styles.muted} className="mt-3">
                  Loading songs...
                </p>

              </Col>

            ) : currentSongs.length > 0 ? (

              currentSongs.map(song => (

                <Col lg={4} md={6} key={song.id}>

                  <SongCard
                    song={{
                      ...song,
                      favorite: favorites.some(
                        favorite =>
                          String(favorite.songId) === String(song.id)
                      )
                    }}
                    onFavorite={handleFavorite}
                    onAdd={handleAddToPlaylist}
                    onEdit={handleEditSong}
                    onDelete={handleDeleteSong}
                  />

                </Col>

              ))

            ) : (

              <Col xs={12}>

                <div className="text-center py-5">

                  <i
                    className="bi bi-music-note-list fs-1"
                    style={{ color: '#10b981' }}
                  ></i>

                  <h5 className="mt-3">
                    No songs found
                  </h5>

                  <p style={styles.muted}>
                    Add songs to your music library.
                  </p>

                </div>

              </Col>

            )}

          </Row>

          {/* Pagination */}
          {!loading && totalPages > 1 && (

            <div className="d-flex justify-content-center align-items-center gap-3 mt-4">

              <Button
                variant="outline-success"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(prev => prev - 1)
                }
              >
                Previous
              </Button>

              <span style={styles.muted}>
                Page {currentPage} of {totalPages}
              </span>

              <Button
                variant="outline-success"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage(prev => prev + 1)
                }
              >
                Next
              </Button>

            </div>

          )}

        </Container>

      </div>

      {/* Hidden PDF Content */}
      <div
        id="songs-pdf"
        style={{
          position: 'fixed',
          left: '-10000px',
          top: '0',
          width: '1000px',
          padding: '30px',
          backgroundColor: '#ffffff',
          color: '#222222',
          zIndex: -1
        }}
      >

        <h2 style={{ fontWeight: 'bold', marginBottom: '10px' }}>
          SOGNI - Music Library
        </h2>

        <p style={{ color: '#555555' }}>
          Total Songs: {songs.length}
        </p>

        <p style={{ color: '#555555' }}>
          Exported on: {new Date().toLocaleString()}
        </p>

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            color: '#222222',
            fontSize: '13px'
          }}
        >

          <thead>

            <tr>

              {[
                'Song',
                'Artist',
                'Album',
                'Genre',
                'Release Year',
                'Duration'
              ].map(item => (

                <th
                  key={item}
                  style={{
                    padding: '10px',
                    border: '1px solid #dddddd',
                    backgroundColor: '#eeeeee',
                    textAlign: 'left'
                  }}
                >
                  {item}
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {songs.map(song => (

              <tr key={song.id}>

                <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                  {song.songName || '-'}
                </td>

                <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                  {song.artist || '-'}
                </td>

                <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                  {song.album || '-'}
                </td>

                <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                  {song.genre || '-'}
                </td>

                <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                  {song.releaseYear || '-'}
                </td>

                <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                  {song.duration || '-'}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Add / Edit Modal */}
      <AddEditSongModal
        show={showModal}
        handleClose={() => {
          setShowModal(false)
          setEditSong(null)
        }}
        handleSave={handleSaveSong}
        song={editSong}
      />

    </div>

  )

}
