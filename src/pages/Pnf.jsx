
import React from 'react'
import { useNavigate } from 'react-router-dom'

import Container from 'react-bootstrap/Container'
import Button from 'react-bootstrap/Button'

export default function NotFoundPage() {

  const navigate = useNavigate()

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center text-center"
      style={{
        minHeight: '100vh',
        background: '#0d141b',
        color: '#ffffff',
        padding: '20px'
      }}
    >
      <div>

        <div
          style={{
            fontSize: '90px',
            color: '#10B981',
            fontWeight: 'bold',
            textShadow: '0 0 25px rgba(16,185,129,0.4)'
          }}
        >
          404
        </div>

        <div
          style={{
            fontSize: '55px',
            color: '#10B981',
            marginBottom: '15px'
          }}
        >
          ♪
        </div>

        <h2 style={{ fontWeight: '700', marginBottom: '15px' }}>
          Oops! Page Not Found
        </h2>

        <p style={{
          color: '#94a3b8',
          fontSize: '16px',
          marginBottom: '8px'
        }}>
          Looks like this page missed its playlist!
        </p>

        <p style={{
          color: '#64748b',
          marginBottom: '30px'
        }}>
          The page you're looking for doesn't exist or may have been moved.
          <br />
          Let's get you back to your music collection.
        </p>

        <Button
          onClick={() => navigate('/dashboard')}
          style={{
            background: '#10B981',
            border: 'none',
            padding: '11px 25px',
            fontWeight: '600',
            borderRadius: '8px',
            marginRight: '10px'
          }}
        >
          Back to Dashboard
        </Button>

        <Button
          onClick={() => navigate('/')}
          variant="outline-light"
          style={{
            padding: '11px 25px',
            borderRadius: '8px'
          }}
        >
          Go to Home
        </Button>

        <div style={{
          marginTop: '45px',
          color: '#10B981',
          fontSize: '22px',
          fontWeight: 'bold',
          letterSpacing: '3px'
        }}>
          SOGNI
        </div>

        <small style={{ color: '#64748b' }}>
          Music Playlist Organizer
        </small>

      </div>
    </Container>
  )
}
