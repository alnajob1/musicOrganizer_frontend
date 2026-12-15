import React, { useState } from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Image from 'react-bootstrap/Image'
import Sidebar from '../components/Sidebar'
import { updateUserAPI } from '../services/apiServices'

export default function ProfilePage() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || 'null')
    } catch {
      return null
    }
  })

  const [name, setName] = useState(currentUser?.name || '')
  const [profileImage, setProfileImage] = useState(
    currentUser?.profileImage || ''
  )
  const [loading, setLoading] = useState(false)

  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      e.target.value = ''
      return
    }

    if (file.size > 1024 * 1024) {
      alert('Image size should be less than 1 MB')
      e.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      setProfileImage(reader.result)
    }

    reader.readAsDataURL(file)
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()

    if (!name.trim()) {
      alert('Please enter your name')
      return
    }

    if (!currentUser?.id) {
      alert('Please login again')
      return
    }

    try {
      setLoading(true)

      const updatedData = {
        name: name.trim(),
        profileImage
      }

      const response = await updateUserAPI(currentUser.id, updatedData)

      const updatedUser = response.data

      localStorage.setItem(
        'currentUser',
        JSON.stringify(updatedUser)
      )

      setCurrentUser(updatedUser)

      // Update Sidebar immediately
      window.dispatchEvent(new Event('userUpdated'))

      alert('Profile updated successfully!')
    } catch (error) {
      console.log('Profile Update Error:', error)
      alert('Unable to update profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#0d141b' }}>
      <Sidebar />

      <Container fluid className="p-4">
        <h2 className="text-light fw-bold mb-2">
          My Profile
        </h2>

        <p className="text-secondary mb-4">
          Manage your personal information and profile photo.
        </p>

        <Row className="justify-content-center">
          <Col xs={12} md={9} lg={7} xl={6}>
            <Card
              className="text-light rounded-4 p-3 p-md-4"
              style={{
                backgroundColor: '#17232d',
                border: '1px solid #263b45'
              }}
            >
              <Card.Body>
                <Form onSubmit={handleUpdateProfile}>
                  {/* Profile Image */}
                  <div className="text-center mb-4">
                    {profileImage ? (
                      <Image
                        src={profileImage}
                        roundedCircle
                        style={{
                          width: '130px',
                          height: '130px',
                          objectFit: 'cover',
                          border: '3px solid #10B981'
                        }}
                      />
                    ) : (
                      <div
                        className="rounded-circle mx-auto d-flex justify-content-center align-items-center"
                        style={{
                          width: '130px',
                          height: '130px',
                          backgroundColor: '#263b45',
                          border: '3px solid #10B981',
                          color: '#10B981',
                          fontSize: '60px'
                        }}
                      >
                        <i className="bi bi-person-fill"></i>
                      </div>
                    )}

                    <div className="mt-3">
                      <Form.Label className="text-light fw-semibold">
                        Change Profile Photo
                      </Form.Label>

                      <Form.Control
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{
                          backgroundColor: '#202d3c',
                          color: 'white',
                          borderColor: '#344657'
                        }}
                      />

                      <Form.Text className="text-secondary">
                        Maximum image size: 1 MB
                      </Form.Text>
                    </div>

                    {profileImage && (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        className="mt-2"
                        onClick={() => setProfileImage('')}
                      >
                        <i className="bi bi-trash me-2"></i>
                        Remove Photo
                      </Button>
                    )}
                  </div>

                  {/* Name */}
                  <Form.Group className="mb-3">
                    <Form.Label className="text-light">
                      Full Name
                    </Form.Label>

                    <Form.Control
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{
                        backgroundColor: '#202d3c',
                        color: 'white',
                        borderColor: '#344657'
                      }}
                    />
                  </Form.Group>

                  {/* Email */}
                  <Form.Group className="mb-4">
                    <Form.Label className="text-light">
                      Email Address
                    </Form.Label>

                    <Form.Control
                      type="email"
                      value={currentUser?.email || ''}
                      disabled
                      style={{
                        backgroundColor: '#202d3c',
                        color: '#9caabd',
                        borderColor: '#344657'
                      }}
                    />
                  </Form.Group>

                  <div className="d-grid">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="border-0 py-2 fw-semibold"
                      style={{ backgroundColor: '#10B981' }}
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}