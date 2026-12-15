
import React, { useEffect, useState } from 'react'

import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import Badge from 'react-bootstrap/Badge'

export default function AddSongsToPlaylistModal({
  show,
  handleClose,
  songs,
  playlist,
  handleAddSongs
}) {

  const [search, setSearch] = useState('')
  const [selectedSongs, setSelectedSongs] = useState([])

  useEffect(() => {
    setSearch('')
    setSelectedSongs([])
  }, [show, playlist])

  const toggleSong = (id) => {

    if (selectedSongs.some(item => String(item) === String(id))) {
      setSelectedSongs(prev =>
        prev.filter(item => String(item) !== String(id))
      )
    } else {
      setSelectedSongs(prev => [...prev, id])
    }

  }

  const availableSongs = (songs || []).filter(song => {

    const existingIds = playlist?.songIds || []

    const alreadyAdded = existingIds.some(
      id => String(id) === String(song.id)
    )

    const searchMatch =
      song.songName?.toLowerCase().includes(search.toLowerCase()) ||
      song.artist?.toLowerCase().includes(search.toLowerCase())

    return !alreadyAdded && searchMatch

  })

  const modalStyle = {
    backgroundColor: '#1a252e',
    color: 'white',
    border: '1px solid #35434e'
  }

  return (

    <Modal
      show={show}
      onHide={handleClose}
      centered
      size="lg"
    >

      <Modal.Header closeButton style={modalStyle}>

        <div>
          <Modal.Title>
            Add Songs to {playlist?.name}
          </Modal.Title>

          <small className="text-secondary">
            Select songs from your library
          </small>
        </div>

      </Modal.Header>

      <Modal.Body style={modalStyle}>

        <Form.Control
          placeholder="Search songs in your library..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-3"
          style={{
            backgroundColor: '#111a23',
            color: 'white',
            border: '1px solid #35434e'
          }}
        />

        <div style={{
          maxHeight: '350px',
          overflowY: 'auto'
        }}>

          {availableSongs.length > 0 ? (

            availableSongs.map(song => (

              <div
                key={song.id}
                className="d-flex align-items-center gap-3 p-2"
                style={{
                  borderBottom: '1px solid #35434e',
                  cursor: 'pointer'
                }}
                onClick={() => toggleSong(song.id)}
              >

                <Form.Check
                  type="checkbox"
                  checked={selectedSongs.some(
                    id => String(id) === String(song.id)
                  )}
                  onChange={() => toggleSong(song.id)}
                  onClick={(e) => e.stopPropagation()}
                />

                <img
                  src={song.coverImage}
                  alt={song.songName}
                  style={{
                    width: '45px',
                    height: '45px',
                    objectFit: 'cover',
                    borderRadius: '7px'
                  }}
                />

                <div className="flex-grow-1">

                  <div className="fw-semibold">
                    {song.songName}
                  </div>

                  <small className="text-secondary">
                    {song.artist} • {song.duration}
                  </small>

                </div>

                <Badge bg="secondary">
                  {song.genre}
                </Badge>

              </div>

            ))

          ) : (

            <p className="text-center text-secondary py-4">
              No available songs found.
            </p>

          )}

        </div>

      </Modal.Body>

      <Modal.Footer style={modalStyle}>

        <span className="text-success me-auto">
          {selectedSongs.length} songs selected
        </span>

        <Button
          variant="secondary"
          onClick={handleClose}
        >
          Cancel
        </Button>

        <Button
          disabled={selectedSongs.length === 0}
          onClick={() => handleAddSongs(selectedSongs)}
          style={{
            backgroundColor: '#10a982',
            border: 'none'
          }}
        >
          Add Selected Songs
        </Button>

      </Modal.Footer>

    </Modal>
  )
}
