
import React, { useState } from 'react'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import InputGroup from 'react-bootstrap/InputGroup'

import { Link, useNavigate } from 'react-router-dom'

import { getUsersAPI } from '../services/apiServices'

export default function Login() {

  const navigate = useNavigate()

  // State variables
  const [email, setEmail] = useState(
    localStorage.getItem('rememberedEmail') || ''
  )

  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(
    Boolean(localStorage.getItem('rememberedEmail'))
  )
  const [loading, setLoading] = useState(false)

  // Login function
  const handleLogin = async (e) => {

    e.preventDefault()

    if (!email.trim() || !password) {
      alert('Please enter email and password')
      return
    }

    try {

      setLoading(true)

      // Get registered users
      const response = await getUsersAPI()

      // Check email and password
      const loggedUser = response.data.find(
        (user) =>
          user.email?.toLowerCase() === email.trim().toLowerCase() &&
          user.password === password
      )

      if (loggedUser) {

        // Save complete user details including profile image
        const currentUser = {
          id: loggedUser.id,
          name: loggedUser.name,
          email: loggedUser.email,
          profileImage: loggedUser.profileImage || ''
        }

        localStorage.setItem(
          'currentUser',
          JSON.stringify(currentUser)
        )

        // Remember email
        if (rememberMe) {

          localStorage.setItem(
            'rememberedEmail',
            email.trim()
          )

        } else {

          localStorage.removeItem('rememberedEmail')

        }

        alert('Login successful')

        // Navigate to Dashboard
        navigate('/dashboard')

      } else {

        alert('Invalid email or password')

      }

    } catch (error) {

      console.log('Login Error:', error)

      alert('Login failed. Please check your server.')

    } finally {

      setLoading(false)

    }

  }

  return (

    <Container
      fluid
      className="min-vh-100 d-flex justify-content-center align-items-center p-3 position-relative overflow-hidden"
      style={{
        background: "radial-gradient(circle at 80% 40%, #064e3b 0%, #10212b 35%, #080d18 75%)"
      }}
    >

      {/* Background Music Decorations */}

      <div
        className="position-absolute"
        style={{
          top: "15%",
          left: "12%",
          color: "#00D6A0",
          fontSize: "55px",
          opacity: 0.35
        }}
      >
        <i className="bi bi-music-note-beamed"></i>
      </div>

      <div
        className="position-absolute"
        style={{
          bottom: "12%",
          right: "12%",
          color: "#00D6A0",
          fontSize: "55px",
          opacity: 0.35
        }}
      >
        <i className="bi bi-music-note"></i>
      </div>

      {/* Vinyl Record Decoration */}

      <div
        className="position-absolute rounded-circle"
        style={{
          width: "150px",
          height: "150px",
          top: "12%",
          right: "12%",
          background: "radial-gradient(circle, #00A878 0%, #10252b 12%, #26333a 14%, #080d18 65%, #26333a 68%, #080d18 100%)",
          opacity: 0.5,
          border: "1px solid #37665d"
        }}
      >
      </div>

      <div
        className="position-absolute rounded-circle"
        style={{
          width: "130px",
          height: "130px",
          bottom: "8%",
          left: "10%",
          background: "radial-gradient(circle, #00A878 0%, #10252b 12%, #26333a 14%, #080d18 65%, #26333a 68%, #080d18 100%)",
          opacity: 0.5,
          border: "1px solid #37665d"
        }}
      >
      </div>

      {/* Login Form */}

      <Row className="justify-content-center w-100 position-relative">

        <Col xs={12} sm={10} md={7} lg={5} xl={4}>

          <Card
            className="text-light rounded-4 p-3 p-md-4"
            style={{
              background: "rgba(20, 32, 43, 0.96)",
              border: "1px solid #267a68",
              boxShadow: "0px 0px 30px rgba(0, 214, 160, 0.18)"
            }}
          >

            <Card.Body>

              {/* Music Logo */}

              <div
                className="d-flex justify-content-center align-items-center mx-auto mb-3 rounded-3"
                style={{
                  width: "55px",
                  height: "55px",
                  backgroundColor: "#123b36",
                  color: "#00D6A0",
                  fontSize: "28px",
                  border: "1px solid #287b68"
                }}
              >
                <i className="bi bi-music-note-beamed"></i>
              </div>

              {/* Heading */}

              <h3 className="text-center fw-bold mb-1">
                Music Playlist Organizer
              </h3>

              <p className="text-center text-secondary mb-4">
                Welcome Back! Log in to manage your music
              </p>

              {/* Login Form */}

              <Form onSubmit={handleLogin}>

                {/* Email */}

                <Form.Group className="mb-3">

                  <Form.Label className="text-light">
                    Email Address
                  </Form.Label>

                  <InputGroup>

                    <InputGroup.Text
                      style={{
                        backgroundColor: "#202d3c",
                        color: "#9caabd",
                        borderColor: "#344657"
                      }}
                    >
                      <i className="bi bi-envelope"></i>
                    </InputGroup.Text>

                    <Form.Control
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{
                        backgroundColor: "#202d3c",
                        color: "white",
                        borderColor: "#344657"
                      }}
                    />

                  </InputGroup>

                </Form.Group>

                {/* Password */}

                <Form.Group className="mb-3">

                  <Form.Label className="text-light">
                    Password
                  </Form.Label>

                  <InputGroup>

                    <InputGroup.Text
                      style={{
                        backgroundColor: "#202d3c",
                        color: "#9caabd",
                        borderColor: "#344657"
                      }}
                    >
                      <i className="bi bi-lock"></i>
                    </InputGroup.Text>

                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      style={{
                        backgroundColor: "#202d3c",
                        color: "white",
                        borderColor: "#344657"
                      }}
                    />

                  </InputGroup>

                </Form.Group>

                {/* Remember Me */}

                <Form.Group className="mb-4">

                  <Form.Check
                    type="checkbox"
                    label="Remember me"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="text-light"
                  />

                </Form.Group>

                {/* Sign In Button */}

                <div className="d-grid">

                  <Button
                    type="submit"
                    disabled={loading}
                    className="border-0 py-2 fw-semibold"
                    style={{
                      backgroundColor: "#10B981",
                      boxShadow: "0px 4px 15px rgba(16, 185, 129, 0.25)"
                    }}
                  >

                    {loading ? 'Signing In...' : 'Sign In'}

                    <i className="bi bi-arrow-right ms-2"></i>

                  </Button>

                </div>

              </Form>

              {/* Register Link */}

              <p className="text-center text-secondary mt-4 mb-0">

                Don't have an account?

                <Link
                  to="/register"
                  className="ms-2 text-decoration-none fw-semibold"
                  style={{ color: "#10B981" }}
                >
                  Create an account
                </Link>

              </p>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>

  )

}
