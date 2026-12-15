
import React from 'react'
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';
import { Link } from 'react-router-dom';

export default function LandingPage() {

  return (

    <Container
      fluid
      className="min-vh-100 d-flex justify-content-center align-items-center text-light p-3"
      style={{
        background: "radial-gradient(circle at 75% 25%, #073b35 0%, #101b2d 40%, #0b1020 100%)"
      }}
    >

      <Container
        className="text-center py-5"
        style={{maxWidth:"750px"}}
      >

        {/* Music Icon */}
        <div
          className="d-flex justify-content-center align-items-center mx-auto mb-3 rounded-4"
          style={{
            width:"85px",
            height:"85px",
            backgroundColor:"#142b35",
            border:"1px solid #176b61",
            boxShadow:"0px 0px 25px rgba(0,255,170,0.25)"
          }}
        >
          <i
            className="bi bi-music-note-beamed"
            style={{
              fontSize:"45px",
              color:"#00D6A0"
            }}
          ></i>
        </div>

        {/* Subtitle */}
        <p
          className="fw-semibold mb-4"
          style={{
            color:"#a5b4c5",
            letterSpacing:"2px",
            fontSize:"13px"
          }}
        >
          <span style={{color:"#00D6A0"}}>●</span>
          {" "} MUSIC PLAYLIST ORGANIZER
        </p>

        {/* Main Heading */}
        <h1
          className="fw-bold mb-3"
          style={{
            fontSize:"clamp(32px, 5vw, 44px)",
            lineHeight:"1.15"
          }}
        >
          Organize Your Music
          <br />
          Collection{" "}
          <span style={{color:"#00D6A0"}}>
            Effortlessly
          </span>
        </h1>

        {/* Description */}
        <p
          className="mb-4 mx-auto"
          style={{
            color:"#9caabd",
            maxWidth:"550px",
            fontSize:"16px",
            lineHeight:"1.6"
          }}
        >
          Create custom playlists, track your listening activity on a calendar,
          and analyze your library with visual charts.
        </p>

        {/* Buttons */}
        <Stack
          direction="horizontal"
          gap={3}
          className="justify-content-center flex-wrap mb-4"
        >

          <Button
            as={Link}
            to="/login"
            className="px-4 py-3 border-0 fw-semibold"
            style={{
              backgroundColor:"#00B982",
              color:"#ffffff",
              borderRadius:"9px",
              boxShadow:"0px 4px 18px rgba(0,255,170,0.2)"
            }}
          >
            Log In to Your Library
            <i className="bi bi-arrow-right ms-2"></i>
          </Button>

          <Button
            as={Link}
            to="/register"
            variant="outline-success"
            className="px-4 py-3 fw-semibold"
            style={{
              borderColor:"#425365",
              color:"#9debd2",
              borderRadius:"9px"
            }}
          >
            Create Account / Register
          </Button>

        </Stack>

        {/* Features */}
        <Stack
          direction="horizontal"
          gap={2}
          className="justify-content-center flex-wrap mb-5"
        >

          <div
            className="px-3 py-2 rounded-3"
            style={{
              backgroundColor:"#172936",
              border:"1px solid #29434a",
              color:"#c4d3df",
              fontSize:"13px"
            }}
          >
            <i className="bi bi-disc me-2"
               style={{color:"#00D6A0"}}></i>
            Custom Playlists
          </div>

          <div
            className="px-3 py-2 rounded-3"
            style={{
              backgroundColor:"#172936",
              border:"1px solid #29434a",
              color:"#c4d3df",
              fontSize:"13px"
            }}
          >
            <i className="bi bi-graph-up me-2"
               style={{color:"#00D6A0"}}></i>
            Smart Search & Charts
          </div>

          <div
            className="px-3 py-2 rounded-3"
            style={{
              backgroundColor:"#172936",
              border:"1px solid #29434a",
              color:"#c4d3df",
              fontSize:"13px"
            }}
          >
            <i className="bi bi-calendar-event me-2"
               style={{color:"#00D6A0"}}></i>
            Activity Calendar & PDF
          </div>

        </Stack>

        {/* Footer */}
        <p
          className="mb-0"
          style={{
            color:"#8492a6",
            fontSize:"12px"
          }}
        >
       
        </p>

      </Container>

    </Container>

  )
}
