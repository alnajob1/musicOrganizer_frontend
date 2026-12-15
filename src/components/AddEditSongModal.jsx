
import React, { useEffect, useState } from 'react'

import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

export default function AddEditSongModal({
  show,
  handleClose,
  handleSave,
  song
}) {

  const [songDetails, setSongDetails] = useState({
    songName: '',
    artist: '',
    album: '',
    genre: '',
    releaseYear: '',
    duration: '',
    coverImage: ''
  })

  const [preview, setPreview] = useState('')

  // Load selected song when editing
  useEffect(() => {

    if (song) {

      setSongDetails({
        songName: song.songName || '',
        artist: song.artist || '',
        album: song.album || '',
        genre: song.genre || '',
        releaseYear: song.releaseYear || '',
        duration: song.duration || '',
        coverImage: song.coverImage || ''
      })

      setPreview(song.coverImage || '')

    } else {

      setSongDetails({
        songName: '',
        artist: '',
        album: '',
        genre: '',
        releaseYear: '',
        duration: '',
        coverImage: ''
      })

      setPreview('')

    }

  }, [song, show])

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target

    setSongDetails({
      ...songDetails,
      [name]: value
    })

  }

  // Save song
  const handleSubmit = (e) => {

    e.preventDefault()

    if (
      !songDetails.songName.trim() ||
      !songDetails.artist.trim() ||
      !songDetails.album.trim() ||
      !songDetails.genre ||
      !songDetails.releaseYear ||
      !songDetails.duration.trim()
    ) {
      alert('Please fill all required fields')
      return
    }

    // Validate release year
    const year = Number(songDetails.releaseYear)

    if (
      !Number.isInteger(year) ||
      year < 1900 ||
      year > new Date().getFullYear()
    ) {
      alert('Please enter a valid release year')
      return
    }

    handleSave({
      ...songDetails,
      releaseYear: year
    })

  }

  const inputStyle = {
    backgroundColor: '#101923',
    border: '1px solid #35434e',
    color: 'white'
  }

  const labelStyle = {
    color: '#dce5eb',
    fontSize: '14px',
    marginBottom: '7px'
  }

  return (

    <Modal
      show={show}
      onHide={handleClose}
      centered
      size="lg"
      contentClassName="border-0"
      style={{ color: 'white' }}
    >

      <div
        style={{
          backgroundColor: '#1b2735',
          border: '1px solid #267a68',
          borderRadius: '12px',
          color: 'white'
        }}
      >

        {/* Modal Header */}
        <Modal.Header
          closeButton
          closeVariant="white"
          style={{
            borderBottom: '1px solid #35434e',
            color: 'white'
          }}
        >

          <div>

            <Modal.Title className="fs-5 fw-bold">
              {song ? 'Edit Song Details' : 'Add New Song'}
            </Modal.Title>

            <small className="text-secondary">
              {song
                ? 'Update song details in your library'
                : 'Add a new song to your music library'}
            </small>

          </div>

        </Modal.Header>

        {/* Modal Body */}
        <Modal.Body className="p-4">

          <Form onSubmit={handleSubmit}>

            {/* Song Name */}
            <Form.Group className="mb-3">

              <Form.Label style={labelStyle}>
                Song Name
              </Form.Label>

              <Form.Control
                type="text"
                name="songName"
                placeholder="Enter song name"
                value={songDetails.songName}
                onChange={handleChange}
                style={inputStyle}
              />

            </Form.Group>

            {/* Artist */}
            <Form.Group className="mb-3">

              <Form.Label style={labelStyle}>
                Artist
              </Form.Label>

              <Form.Control
                type="text"
                name="artist"
                placeholder="Enter artist name"
                value={songDetails.artist}
                onChange={handleChange}
                style={inputStyle}
              />

            </Form.Group>

            {/* Album and Genre */}
            <Row>

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label style={labelStyle}>
                    Album
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="album"
                    placeholder="Enter album"
                    value={songDetails.album}
                    onChange={handleChange}
                    style={inputStyle}
                  />

                </Form.Group>

              </Col>

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label style={labelStyle}>
                    Genre
                  </Form.Label>

                  <Form.Select
                    name="genre"
                    value={songDetails.genre}
                    onChange={handleChange}
                    style={inputStyle}
                  >

                    <option value="">Select Genre</option>
                    <option value="Synthwave">Synthwave</option>
                    <option value="Pop">Pop</option>
                    <option value="Indie">Indie</option>
                    <option value="Lo-Fi">Lo-Fi</option>
                    <option value="Ambient">Ambient</option>
                    <option value="Acoustic">Acoustic</option>
                    <option value="Retro">Retro</option>
                    <option value="Rock">Rock</option>

                  </Form.Select>

                </Form.Group>

              </Col>

            </Row>

            {/* Release Year and Duration */}
            <Row>

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label style={labelStyle}>
                    Release Year
                  </Form.Label>

                  <Form.Control
                    type="number"
                    name="releaseYear"
                    placeholder="2024"
                    value={songDetails.releaseYear}
                    onChange={handleChange}
                    style={inputStyle}
                  />

                </Form.Group>

              </Col>

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label style={labelStyle}>
                    Duration (MM:SS)
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="duration"
                    placeholder="03:45"
                    value={songDetails.duration}
                    onChange={handleChange}
                    style={inputStyle}
                  />

                </Form.Group>

              </Col>

            </Row>

            {/* Cover Image */}
            <Form.Group className="mb-3">

              <Form.Label style={labelStyle}>
                Cover Image
              </Form.Label>

              <div
                className="d-flex align-items-center gap-3 p-3"
                style={{
                  border: '1px dashed #52616d',
                  borderRadius: '8px',
                  backgroundColor: '#16222e'
                }}
              >

                {preview && (

                  <img
                    src={preview}
                    alt="Song Cover"
                    style={{
                      width: '65px',
                      height: '65px',
                      objectFit: 'cover',
                      borderRadius: '7px'
                    }}
                    onError={() => setPreview('')}
                  />

                )}

                <div className="flex-grow-1">

                  <Form.Control
                    type="text"
                    name="coverImage"
                    placeholder="Enter cover image URL"
                    value={songDetails.coverImage}
                    onChange={(e) => {
                      handleChange(e)
                      setPreview(e.target.value)
                    }}
                    style={inputStyle}
                  />

                  <small className="text-secondary">
                    Paste song cover image URL
                  </small>

                </div>

              </div>

            </Form.Group>

            {/* Buttons */}
            <div className="d-flex justify-content-end gap-2 mt-4">

              <Button
                variant="outline-secondary"
                type="button"
                onClick={handleClose}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                style={{
                  backgroundColor: '#10b981',
                  border: 'none'
                }}
              >
                {song ? 'Update Song' : 'Save Song'}
              </Button>

            </div>

          </Form>

        </Modal.Body>

      </div>

    </Modal>

  )

}
