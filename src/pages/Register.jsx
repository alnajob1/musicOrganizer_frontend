import React, { useState } from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import InputGroup from 'react-bootstrap/InputGroup'
import Image from 'react-bootstrap/Image'
import { Link, useNavigate } from 'react-router-dom'
import { registerAPI, getUsersAPI } from '../services/apiServices'

export default function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [profileImage, setProfileImage] = useState('')
  const [terms, setTerms] = useState(false)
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

  const handleRegister = async (e) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      alert('Please fill all fields')
      return
    }

    if (password.length < 6) {
      alert('Password must contain at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    if (!terms) {
      alert('Please accept Terms and Conditions')
      return
    }

    try {
      setLoading(true)

      const response = await getUsersAPI()

      const existingUser = response.data.find(
        (user) =>
          user.email?.toLowerCase() === email.trim().toLowerCase()
      )

      if (existingUser) {
        alert('Email already registered')
        return
      }

      const reqBody = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        profileImage
      }

      const result = await registerAPI(reqBody)

      if (result.status === 201) {
        alert('Registration successful')
        navigate('/login')
      }
    } catch (error) {
      console.log('Registration Error:', error)
      alert('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    backgroundColor: '#202d3c',
    color: 'white',
    borderColor: '#344657'
  }

  return (
    <Container
      fluid
      className="min-vh-100 d-flex justify-content-center align-items-center p-3"
      style={{
        background: 'radial-gradient(circle at 80% 40%, #064e3b 0%, #10212b 35%, #080d18 75%)'
      }}
    >
      <Row className="justify-content-center w-100">
        <Col xs={12} sm={10} md={7} lg={6} xl={5}>
          <Card
            className="text-light rounded-4 p-3 p-md-4"
            style={{
              background: 'rgba(20, 32, 43, 0.96)',
              border: '1px solid #267a68',
              boxShadow: '0px 0px 30px rgba(0, 214, 160, 0.18)'
            }}
          >
            <Card.Body>
              <div
                className="d-flex justify-content-center align-items-center mx-auto mb-3 rounded-3"
                style={{
                  width: '55px',
                  height: '55px',
                  backgroundColor: '#123b36',
                  color: '#00D6A0',
                  fontSize: '28px'
                }}
              >
                <i className="bi bi-music-note-beamed"></i>
              </div>

              <h3 className="text-center fw-bold mb-1">
                Music Playlist Organizer
              </h3>

              <p className="text-center text-secondary mb-4">
                Create Account · Build and organize your ultimate playlist
              </p>

              <Form onSubmit={handleRegister}>
                {/* Profile Photo */}
                <Form.Group className="mb-3 text-center">
                  <div className="mb-2">
                    {profileImage ? (
                      <Image
                        src={profileImage}
                        roundedCircle
                        style={{
                          width: '95px',
                          height: '95px',
                          objectFit: 'cover',
                          border: '3px solid #10B981'
                        }}
                      />
                    ) : (
                      <div
                        className="rounded-circle mx-auto d-flex justify-content-center align-items-center"
                        style={{
                          width: '95px',
                          height: '95px',
                          backgroundColor: '#263b45',
                          border: '2px solid #10B981',
                          color: '#10B981',
                          fontSize: '40px'
                        }}
                      >
                        <i className="bi bi-person-fill"></i>
                      </div>
                    )}
                  </div>

                  <Form.Label className="text-light fw-semibold">
                    Profile Photo (Optional)
                  </Form.Label>

                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={inputStyle}
                  />

                  <Form.Text className="text-secondary">
                    Select an image up to 1 MB
                  </Form.Text>
                </Form.Group>

                {/* Name */}
                <Form.Group className="mb-3">
                  <Form.Label className="text-light">Full Name</Form.Label>
                  <InputGroup>
                    <InputGroup.Text style={inputStyle}>
                      <i className="bi bi-person"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={inputStyle}
                    />
                  </InputGroup>
                </Form.Group>

                {/* Email */}
                <Form.Group className="mb-3">
                  <Form.Label className="text-light">Email Address</Form.Label>
                  <InputGroup>
                    <InputGroup.Text style={inputStyle}>
                      <i className="bi bi-envelope"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={inputStyle}
                    />
                  </InputGroup>
                </Form.Group>

                {/* Password */}
                <Form.Group className="mb-3">
                  <Form.Label className="text-light">Password</Form.Label>
                  <InputGroup>
                    <InputGroup.Text style={inputStyle}>
                      <i className="bi bi-lock"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={inputStyle}
                    />
                  </InputGroup>
                </Form.Group>

                {/* Confirm Password */}
                <Form.Group className="mb-3">
                  <Form.Label className="text-light">
                    Confirm Password
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Text style={inputStyle}>
                      <i className="bi bi-lock-fill"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      style={inputStyle}
                    />
                  </InputGroup>
                </Form.Group>

                {/* Terms */}
                <Form.Group className="mb-4">
                  <Form.Check
                    type="checkbox"
                    checked={terms}
                    onChange={(e) => setTerms(e.target.checked)}
                    className="text-light"
                    label="I agree to the Terms of Service and Privacy Policy"
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="border-0 py-2 fw-semibold"
                    style={{ backgroundColor: '#10B981' }}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                    <i className="bi bi-arrow-right ms-2"></i>
                  </Button>
                </div>
              </Form>

              <p className="text-center text-secondary mt-4 mb-0">
                Already have an account?
                <Link
                  to="/login"
                  className="ms-2 text-decoration-none fw-semibold"
                  style={{ color: '#10B981' }}
                >
                  Sign In
                </Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}