import React, { useEffect, useState } from 'react'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Table from 'react-bootstrap/Table'
import Spinner from 'react-bootstrap/Spinner'

import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

import Sidebar from '../components/Sidebar'
import CreateEditPlaylistModal from '../components/CreateEditPlaylistModal'
import AddSongsToPlaylistModal from '../components/AddSongsToPlaylistModal'

import {
  getSongsAPI,
  getPlaylistsAPI,
  addPlaylistAPI,
  updatePlaylistAPI,
  deletePlaylistAPI,
  getActivitiesAPI,
  addActivityAPI,
  updateActivityAPI,
  deleteActivityAPI
} from '../services/apiServices'

// Cloudinary Configuration
const CLOUD_NAME = 'hydja3lj'
const UPLOAD_PRESET = 'musicAppFront'

export default function PlaylistPage() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null')
  const userId = currentUser?.id

  const [songs, setSongs] = useState([])
  const [playlists, setPlaylists] = useState([])
  const [selectedPlaylist, setSelectedPlaylist] = useState(null)

  const [showPlaylistModal, setShowPlaylistModal] = useState(false)
  const [showAddSongsModal, setShowAddSongsModal] = useState(false)

  const [editPlaylist, setEditPlaylist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [exportingType, setExportingType] = useState(null)

  useEffect(() => {
    if (userId) {
      fetchData()
    } else {
      setLoading(false)
    }
  }, [userId])

  // Get local date
  const getLocalDate = () => {
    const today = new Date()

    return `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, '0')}-${String(
      today.getDate()
    ).padStart(2, '0')}`
  }

  // Fetch songs and playlists
  const fetchData = async () => {
    try {
      setLoading(true)

      const [songsResponse, playlistsResponse] = await Promise.all([
        getSongsAPI(userId),
        getPlaylistsAPI(userId)
      ])

      setSongs(songsResponse.data)
      setPlaylists(playlistsResponse.data)

      if (playlistsResponse.data.length > 0) {
        setSelectedPlaylist(playlistsResponse.data[0])
      } else {
        setSelectedPlaylist(null)
      }
    } catch (error) {
      console.log(error)
      alert('Unable to load playlists')
    } finally {
      setLoading(false)
    }
  }

  // Create or Edit Playlist
  const handleSavePlaylist = async (data) => {
    try {
      if (editPlaylist) {
        const response = await updatePlaylistAPI(editPlaylist.id, data)

        setPlaylists(prev =>
          prev.map(item =>
            String(item.id) === String(editPlaylist.id)
              ? response.data
              : item
          )
        )

        setSelectedPlaylist(response.data)
        alert('Playlist updated successfully')
      } else {
        const newPlaylist = {
          ...data,
          userId,
          songIds: [],
          songCount: 0
        }

        const response = await addPlaylistAPI(newPlaylist)
        const createdPlaylist = response.data

        setPlaylists(prev => [...prev, createdPlaylist])
        setSelectedPlaylist(createdPlaylist)

        // Add playlist to Calendar
        try {
          await addActivityAPI({
            userId,
            type: 'playlist',
            playlistId: createdPlaylist.id,
            name: createdPlaylist.name,
            songCount: 0,
            duration: '0 mins',
            time: new Date().toLocaleTimeString(),
            date: getLocalDate()
          })
        } catch (activityError) {
          console.log('Calendar activity error:', activityError)
        }

        alert('Playlist created successfully')
      }

      setShowPlaylistModal(false)
      setEditPlaylist(null)
    } catch (error) {
      console.log(error)
      alert('Unable to save playlist')
    }
  }

  // Convert a song duration (mm:ss or hh:mm:ss) into seconds
  const getDurationInSeconds = (duration) => {
    if (typeof duration === 'number') return duration

    const value = String(duration || '0:00').trim()
    const parts = value.split(':').map(Number)

    if (parts.length === 2 && parts.every(Number.isFinite)) {
      return (parts[0] * 60) + parts[1]
    }

    if (parts.length === 3 && parts.every(Number.isFinite)) {
      return (parts[0] * 3600) + (parts[1] * 60) + parts[2]
    }

    // Also supports values such as "4 mins" or "4 min 25 sec"
    const minutes = Number(value.match(/(\d+(?:\.\d+)?)\s*(?:mins?|minutes?)/i)?.[1] || 0)
    const seconds = Number(value.match(/(\d+(?:\.\d+)?)\s*(?:secs?|seconds?)/i)?.[1] || 0)
    return (minutes * 60) + seconds
  }

  // Get the total duration of all songs in a playlist
  const getPlaylistTotalDuration = (playlist) => {
    const playlistSongIds = (playlist.songIds || []).map(id => String(id))
    const playlistSongs = songs.filter(song =>
      playlistSongIds.includes(String(song.id))
    )

    const totalSeconds = playlistSongs.reduce((total, song) => {
      return total + getDurationInSeconds(song.duration)
    }, 0)

    const totalMinutes = Math.floor(totalSeconds / 60)
    const remainingSeconds = totalSeconds % 60

    if (totalMinutes === 0 && remainingSeconds === 0) return '0 mins'
    if (remainingSeconds === 0) return `${totalMinutes} mins`
    if (totalMinutes === 0) return `${remainingSeconds} secs`
    return `${totalMinutes} mins ${remainingSeconds} secs`
  }

  // Update Calendar activity
  const updatePlaylistActivity = async (playlist, count) => {
    try {
      const response = await getActivitiesAPI(userId)
      const totalDuration = getPlaylistTotalDuration(playlist)

      const activity = response.data.find(item =>
        item.type === 'playlist' &&
        String(item.playlistId) === String(playlist.id)
      )

      if (activity) {
        // Keep the original creation date and time; update only playlist details.
        await updateActivityAPI(activity.id, {
          name: playlist.name,
          songCount: count,
          duration: totalDuration,
          time: activity.time || new Date().toLocaleTimeString(),
          date: activity.date || getLocalDate()
        })
      } else {
        const now = new Date()
        await addActivityAPI({
          userId,
          type: 'playlist',
          playlistId: playlist.id,
          name: playlist.name,
          songCount: count,
          duration: totalDuration,
          time: now.toLocaleTimeString(),
          date: getLocalDate()
        })
      }
    } catch (error) {
      console.log('Calendar activity update error:', error)
    }
  }

  // Add songs to playlist
  const handleAddSongs = async (selectedSongIds) => {
    try {
      const existingIds = selectedPlaylist?.songIds || []

      const newIds = selectedSongIds.map(item => {
        if (typeof item === 'object') {
          return String(item.id)
        }
        return String(item)
      })

      const updatedSongIds = [
        ...new Set([
          ...existingIds.map(id => String(id)),
          ...newIds
        ])
      ]

      const updatedPlaylist = {
        ...selectedPlaylist,
        songIds: updatedSongIds,
        songCount: updatedSongIds.length
      }

      const response = await updatePlaylistAPI(
        selectedPlaylist.id,
        updatedPlaylist
      )

      const savedPlaylist = response.data

      setPlaylists(prev =>
        prev.map(item =>
          String(item.id) === String(savedPlaylist.id)
            ? savedPlaylist
            : item
        )
      )

      setSelectedPlaylist(savedPlaylist)

      await updatePlaylistActivity(
        savedPlaylist,
        savedPlaylist.songIds.length
      )

      setShowAddSongsModal(false)
      alert('Songs added successfully')
    } catch (error) {
      console.log(error)
      alert('Unable to add songs')
    }
  }

  // Remove song from playlist
  const handleRemoveSong = async (songId) => {
    try {
      const updatedSongIds = (
        selectedPlaylist.songIds || []
      ).filter(id =>
        String(id) !== String(songId)
      )

      const updatedPlaylist = {
        ...selectedPlaylist,
        songIds: updatedSongIds,
        songCount: updatedSongIds.length
      }

      const response = await updatePlaylistAPI(
        selectedPlaylist.id,
        updatedPlaylist
      )

      const savedPlaylist = response.data

      setPlaylists(prev =>
        prev.map(item =>
          String(item.id) === String(savedPlaylist.id)
            ? savedPlaylist
            : item
        )
      )

      setSelectedPlaylist(savedPlaylist)

      await updatePlaylistActivity(
        savedPlaylist,
        savedPlaylist.songIds.length
      )

      alert('Song removed from playlist')
    } catch (error) {
      console.log(error)
      alert('Unable to remove song')
    }
  }

  // Delete playlist
  const handleDeletePlaylist = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this playlist?'
    )

    if (!confirmDelete) {
      return
    }

    try {
      await deletePlaylistAPI(id)

      const activitiesResponse = await getActivitiesAPI(userId)

      const relatedActivities = activitiesResponse.data.filter(item =>
        item.type === 'playlist' &&
        String(item.playlistId) === String(id)
      )

      for (const activity of relatedActivities) {
        await deleteActivityAPI(activity.id)
      }

      const updatedPlaylists = playlists.filter(item =>
        String(item.id) !== String(id)
      )

      setPlaylists(updatedPlaylists)

      if (String(selectedPlaylist?.id) === String(id)) {
        setSelectedPlaylist(updatedPlaylists[0] || null)
      }

      alert('Playlist deleted successfully')
    } catch (error) {
      console.log(error)
      alert('Unable to delete playlist')
    }
  }

  // Edit playlist
  const handleEditPlaylist = (playlist) => {
    setEditPlaylist(playlist)
    setShowPlaylistModal(true)
  }

  // Get songs of selected playlist
  const selectedSongs = songs.filter(song =>
    (selectedPlaylist?.songIds || []).some(
      id => String(id) === String(song.id)
    )
  )

  // Get songs separately for each playlist for All Playlists PDF
  const playlistPDFData = playlists.map(playlist => {
    const playlistSongs = songs.filter(song =>
      (playlist.songIds || []).some(
        id => String(id) === String(song.id)
      )
    )

    return {
      ...playlist,
      playlistSongs
    }
  })

  // Total song entries across all playlists.
  // A song in two playlists is counted twice because it appears twice in the PDF.
  const totalPlaylistSongs = playlistPDFData.reduce(
    (total, playlist) => total + playlist.playlistSongs.length,
    0
  )

  // Common PDF export and Cloudinary upload function
  const exportPDF = async (elementId, fileName) => {
    try {
      if (!CLOUD_NAME || CLOUD_NAME === 'your_cloudinary_cloud_name' ||
          !UPLOAD_PRESET || UPLOAD_PRESET === 'your_unsigned_upload_preset') {
        alert('Please add your Cloudinary Cloud Name and Unsigned Upload Preset in PlaylistPage.jsx')
        return
      }

      const element = document.getElementById(elementId)

      if (!element) {
        alert('PDF content not found')
        return
      }

      setExportingType(elementId)

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        windowWidth: element.scrollWidth
      })

      const imageURL = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imageHeight = (canvas.height * pdfWidth) / canvas.width

      let heightLeft = imageHeight
      let position = 0

      pdf.addImage(imageURL, 'PNG', 0, position, pdfWidth, imageHeight)
      heightLeft -= pdfHeight

      while (heightLeft > 0) {
        position = heightLeft - imageHeight
        pdf.addPage()
        pdf.addImage(imageURL, 'PNG', 0, position, pdfWidth, imageHeight)
        heightLeft -= pdfHeight
      }

      // Convert PDF to Blob
      const pdfBlob = pdf.output('blob')

      // Upload PDF to Cloudinary
      const formData = new FormData()
      formData.append('file', pdfBlob, fileName)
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

      // Download PDF to local system
      pdf.save(fileName)

      const downloadDate = new Date()
      const formattedDate =
        `${downloadDate.toLocaleDateString()}, ${downloadDate.toLocaleTimeString()}`

      console.log('PDF downloaded successfully:', fileName)
      console.log('Download date:', formattedDate)
      console.log('Cloudinary PDF URL:', cloudinaryData.secure_url)

      alert('PDF downloaded  successfully!')
    } catch (error) {
      console.log('PDF Export / Cloudinary Upload Error:', error)
      alert(error.message || 'Unable to export or upload PDF')
    } finally {
      setExportingType(null)
    }
  }

  // Export all playlists with each playlist name and its songs
  const downloadAllSongsPDF = () => {
    if (playlists.length === 0 || totalPlaylistSongs === 0) {
      alert('No songs available in playlists')
      return
    }

    exportPDF('all-songs-pdf', 'Sogni-All-Playlists.pdf')
  }

  // Export only selected playlist
  const downloadPlaylistPDF = () => {
    if (!selectedPlaylist) {
      alert('Please select a playlist')
      return
    }

    if (selectedSongs.length === 0) {
      alert('No songs in this playlist')
      return
    }

    const safeName = selectedPlaylist.name.replace(/[^a-z0-9]/gi, '-')

    exportPDF(
      'playlist-pdf',
      `Sogni-${safeName}.pdf`
    )
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <Spinner animation="border" variant="light" />
      </div>
    )
  }

  return (
    <Container
      fluid
      className="p-0"
      style={{
        minHeight: '100vh',
        background: '#0d141b',
        color: 'white'
      }}
    >
      <div className="d-flex" style={{ width: '100%', minHeight: '100vh' }}>
        <div style={{ width: '245px', minWidth: '245px', flexShrink: 0 }}>
          <Sidebar />
        </div>

        <main style={{ flex: 1, minWidth: 0, padding: '24px' }}>
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold">My Playlists</h2>
              <p className="text-secondary">
                Manage your music collections
              </p>
            </div>

            <div className="d-flex gap-2">
              <Button
                variant="outline-success"
                onClick={downloadAllSongsPDF}
                disabled={exportingType !== null || totalPlaylistSongs === 0}
              >
                <i className="bi bi-file-earmark-pdf me-2"></i>
                {exportingType === 'all-songs-pdf' ? 'Exporting...' : 'All Playlists PDF'}
              </Button>

              <Button
                variant="success"
                onClick={() => {
                  setEditPlaylist(null)
                  setShowPlaylistModal(true)
                }}
              >
                <i className="bi bi-plus-lg me-2"></i>
                Create Playlist
              </Button>
            </div>
          </div>

          {/* Playlist Cards */}
          <Row className="g-4">
            {playlists.map(playlist => (
              <Col md={4} key={playlist.id}>
                <Card
                  onClick={() => setSelectedPlaylist(playlist)}
                  style={{
                    background:
                      String(selectedPlaylist?.id) === String(playlist.id)
                        ? '#253747'
                        : '#18232d',
                    color: 'white',
                    border:
                      String(selectedPlaylist?.id) === String(playlist.id)
                        ? '2px solid #10b981'
                        : '1px solid #34424d',
                    cursor: 'pointer'
                  }}
                >
                  <Card.Body>
                    <div className="d-flex justify-content-between">
                      <h5 className="fw-bold">
                        {playlist.name}
                      </h5>

                      <div>
                        <Button
                          size="sm"
                          variant="link"
                          className="text-info"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEditPlaylist(playlist)
                          }}
                        >
                          <i className="bi bi-pencil"></i>
                        </Button>

                        <Button
                          size="sm"
                          variant="link"
                          className="text-danger"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeletePlaylist(playlist.id)
                          }}
                        >
                          <i className="bi bi-trash"></i>
                        </Button>
                      </div>
                    </div>

                    <p className="text-secondary mb-2">
                      {playlist.description}
                    </p>

                    <p className="mb-0">
                      <i className="bi bi-music-note-list me-2"></i>
                      {(playlist.songIds || []).length} Songs
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <hr
            className="my-4"
            style={{ borderColor: '#34424d' }}
          />

          {/* Selected Playlist */}
          {selectedPlaylist ? (
            <>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h4>{selectedPlaylist.name}</h4>
                  <p className="text-secondary">
                    {selectedSongs.length} songs in this playlist
                  </p>
                </div>

                <div className="d-flex gap-2">
                  <Button
                    variant="outline-success"
                    onClick={downloadPlaylistPDF}
                    disabled={exportingType !== null || selectedSongs.length === 0}
                  >
                    <i className="bi bi-file-earmark-pdf me-2"></i>
                    {exportingType === 'playlist-pdf' ? 'Exporting...' : 'Playlist PDF'}
                  </Button>

                  <Button
                    variant="success"
                    onClick={() => setShowAddSongsModal(true)}
                  >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Songs
                  </Button>
                </div>
              </div>

              {/* Selected Playlist PDF Content */}
              <div
                id="playlist-pdf"
                style={{
                  backgroundColor: '#ffffff',
                  color: '#222222',
                  padding: '30px',
                  width: '100%',
                  minWidth: '900px',
                  fontFamily: 'Arial, sans-serif'
                }}
              >
                <h2 style={{ fontWeight: 'bold' }}>
                  SOGNI - Music Library
                </h2>

                <h3
                  style={{
                    backgroundColor: '#eeeeee',
                    padding: '12px',
                    border: '1px solid #dddddd',
                    fontSize: '20px',
                    color: '#222222'
                  }}
                >
                  Playlist Name: {selectedPlaylist.name}
                </h3>

                <p style={{ color: '#666666', marginBottom: '5px' }}>
                  Total Songs: {selectedSongs.length}
                </p>

                <p style={{ color: '#666666', marginBottom: '15px' }}>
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
                    <tr style={{ backgroundColor: '#eeeeee' }}>
                      {[
                        'Song',
                        'Artist',
                        'Album',
                        'Genre',
                        'Release Year',
                        'Duration'
                      ].map(heading => (
                        <th
                          key={heading}
                          style={{
                            padding: '10px',
                            border: '1px solid #dddddd',
                            textAlign: 'left'
                          }}
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {selectedSongs.map(song => (
                      <tr key={song.id}>
                        <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                          {song.songName}
                        </td>
                        <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                          {song.artist}
                        </td>
                        <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                          {song.album}
                        </td>
                        <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                          {song.genre}
                        </td>
                        <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                          {song.releaseYear}
                        </td>
                        <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                          {song.duration}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Original Playlist Songs Table */}
              <div className="mt-4">
                {selectedSongs.length > 0 ? (
                  <Table
                    responsive
                    hover
                    variant="dark"
                    className="align-middle"
                  >
                    <thead>
                      <tr>
                        <th>Song</th>
                        <th>Artist</th>
                        <th>Album</th>
                        <th>Duration</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {selectedSongs.map(song => (
                        <tr key={song.id}>
                          <td>
                            <div className="d-flex align-items-center gap-3">
                              <img
                                src={song.coverImage}
                                alt={song.songName}
                                width="45"
                                height="45"
                                style={{
                                  objectFit: 'cover',
                                  borderRadius: '8px'
                                }}
                              />
                              {song.songName}
                            </div>
                          </td>

                          <td>{song.artist}</td>
                          <td>{song.album}</td>
                          <td>{song.duration}</td>

                          <td>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleRemoveSong(song.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                ) : (
                  <div className="text-center py-5">
                    <i className="bi bi-music-note-list fs-1 text-secondary"></i>
                    <h5 className="mt-3">
                      No songs added yet
                    </h5>
                    <p className="text-secondary">
                      Add songs to this playlist
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-5">
              <h5>No playlists available</h5>
              <p className="text-secondary">
                Create your first playlist
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Hidden All Playlists PDF Content */}
      <div
        id="all-songs-pdf"
        style={{
          position: 'fixed',
          left: '-10000px',
          top: '0',
          width: '1000px',
          padding: '30px',
          backgroundColor: '#ffffff',
          color: '#222222',
          zIndex: -1,
          fontFamily: 'Arial, sans-serif'
        }}
      >
        <h2 style={{ fontWeight: 'bold', color: '#222222' }}>
          SOGNI - Music Library
        </h2>

        <p style={{ color: '#666666', marginBottom: '5px' }}>
          Total Songs: {totalPlaylistSongs}
        </p>

        <p style={{ color: '#666666', marginBottom: '25px' }}>
          Exported on: {new Date().toLocaleString()}
        </p>

        {playlistPDFData.map(playlist => (
          <div
            key={playlist.id}
            style={{ marginBottom: '30px' }}
          >
            {/* Playlist Name Heading */}
            <h3
              style={{
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '12px',
                color: '#222222',
                backgroundColor: '#eeeeee',
                padding: '12px',
                border: '1px solid #dddddd'
              }}
            >
              Playlist Name: {playlist.name}
            </h3>

            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                color: '#222222',
                fontSize: '13px'
              }}
            >
              <thead>
                <tr style={{ backgroundColor: '#eeeeee' }}>
                  {[
                    'Song',
                    'Artist',
                    'Album',
                    'Genre',
                    'Release Year',
                    'Duration'
                  ].map(heading => (
                    <th
                      key={heading}
                      style={{
                        padding: '10px',
                        border: '1px solid #dddddd',
                        textAlign: 'left'
                      }}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {playlist.playlistSongs.length > 0 ? (
                  playlist.playlistSongs.map(song => (
                    <tr key={song.id}>
                      <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                        {song.songName}
                      </td>
                      <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                        {song.artist}
                      </td>
                      <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                        {song.album}
                      </td>
                      <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                        {song.genre}
                      </td>
                      <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                        {song.releaseYear}
                      </td>
                      <td style={{ padding: '10px', border: '1px solid #dddddd' }}>
                        {song.duration}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      style={{
                        padding: '10px',
                        border: '1px solid #dddddd',
                        textAlign: 'center'
                      }}
                    >
                      No songs in this playlist
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {/* Create / Edit Playlist Modal */}
      <CreateEditPlaylistModal
        show={showPlaylistModal}
        handleClose={() => {
          setShowPlaylistModal(false)
          setEditPlaylist(null)
        }}
        handleSave={handleSavePlaylist}
        playlist={editPlaylist}
      />

      {/* Add Songs Modal */}
      <AddSongsToPlaylistModal
        show={showAddSongsModal}
        handleClose={() => setShowAddSongsModal(false)}
        handleAddSongs={handleAddSongs}
        songs={songs}
        playlist={selectedPlaylist}
      />
    </Container>
  )
}
