
import React, { useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'

export default function CreateEditPlaylistModal({
  show,
  handleClose,
  handleSave,
  playlist
}) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [coverImage, setCoverImage] = useState('')

  useEffect(() => {
    if (playlist) {
      setName(playlist.name)
      setDescription(playlist.description)
      setCoverImage(playlist.coverImage)
    } else {
      setName('')
      setDescription('')
      setCoverImage('')
    }
  }, [playlist, show])

  const savePlaylist = () => {
    if (!name.trim()) {
      alert('Please enter playlist name')
      return
    }

    handleSave({
      name,
      description,
      coverImage: coverImage || 'https://placehold.co/150x150?text=Music'
    })
  }

  const modalStyle = {
    backgroundColor: '#1a252e',
    color: 'white',
    border: '1px solid #35434e'
  }

  const inputStyle = {
    backgroundColor: '#111a23',
    border: '1px solid #35434e',
    color: 'white'
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton style={modalStyle}>
        <div>
          <Modal.Title>
            {playlist ? 'Edit Playlist' : 'Create New Playlist'}
          </Modal.Title>
          <small className="text-secondary">
            Set up a new collection for your songs
          </small>
        </div>
      </Modal.Header>

      <Modal.Body style={modalStyle}>
        <Form.Group className="mb-3">
          <Form.Label>Playlist Name</Form.Label>
          <Form.Control
            placeholder="Enter playlist name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description (Optional)</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Describe your playlist"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={inputStyle}
          />
        </Form.Group>

        <Form.Group>
          <Form.Label>Playlist Cover Image URL</Form.Label>
          <Form.Control
            placeholder="Paste image URL"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            style={inputStyle}
          />
        </Form.Group>

        {coverImage && (
          <img
            src={coverImage}
            alt="Cover"
            className="mt-3 rounded"
            style={{
              width: '70px',
              height: '70px',
              objectFit: 'cover'
            }}
          />
        )}
      </Modal.Body>

      <Modal.Footer style={modalStyle}>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>

        <Button
          onClick={savePlaylist}
          style={{
            backgroundColor: '#10a982',
            border: 'none'
          }}
        >
          {playlist ? 'Update Playlist' : 'Save Playlist'}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
