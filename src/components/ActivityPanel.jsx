
import React from 'react'
import Card from 'react-bootstrap/Card'
import Badge from 'react-bootstrap/Badge'

export default function ActivityPanel({ selectedDate, activities }) {

  const dateTitle = selectedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })

  const songs = activities.songs || []
  const playlists = activities.playlists || []

  return (

    <Card className="calendar-card h-100">

      <Card.Header className="calendar-card-header">

        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">

          <h6 className="text-light fw-semibold mb-0">
            Activity on {dateTitle}
          </h6>

          <Badge className="activity-badge">
            {songs.length + playlists.length} Events Recorded
          </Badge>

        </div>

      </Card.Header>

      <Card.Body>

        {/* Songs Added */}
        <h6 className="text-light fw-semibold mb-3">
          Songs Added ({songs.length})
        </h6>

        {songs.length === 0 ? (

          <p className="text-secondary small">
            No songs added on this date.
          </p>

        ) : (

          songs.map((song, index) => (

            <div className="activity-item mb-2" key={index}>

              <div className="song-cover">
                <i className="bi bi-music-note-beamed"></i>
              </div>

              <div className="flex-grow-1">

                <h6 className="text-light mb-1">
                  {song.name || 'Unknown Song'}
                </h6>

                <p className="text-secondary small mb-0">
                  {song.artist || 'Unknown Artist'}
                </p>

                <small className="text-secondary">
                  {song.duration || '00:00'}
                </small>

              </div>

              {song.time && (
                <Badge className="activity-time">
                  {song.time}
                </Badge>
              )}

            </div>

          ))

        )}

        {/* Playlists Created */}
        <h6 className="text-light fw-semibold mt-4 mb-3">
          Playlists Created ({playlists.length})
        </h6>

        {playlists.length === 0 ? (

          <p className="text-secondary small">
            No playlists created on this date.
          </p>

        ) : (

          playlists.map((playlist, index) => (

            <div className="activity-item mb-2" key={index}>

              <div className="song-cover">
                <i className="bi bi-music-note-list"></i>
              </div>

              <div className="flex-grow-1">

                <h6 className="text-light mb-1">
                  {playlist.name || 'Untitled Playlist'}
                </h6>

                <small className="text-secondary">
                  {playlist.songCount || 0} Songs · {playlist.duration || '0 mins'}
                </small>

              </div>

              <div className="d-flex flex-column align-items-end gap-2">
                {playlist.time && (
                  <Badge className="activity-time">
                    {playlist.time}
                  </Badge>
                )}

                <Badge className="playlist-badge">
                  <i className="bi bi-folder me-1"></i>
                  Playlist Created
                </Badge>
              </div>

            </div>

          ))

        )}

        {/* Summary */}
        <div className="activity-summary mt-3">

          <small className="text-light">
            <strong>Summary:</strong> {songs.length} songs added,
            {" "}{playlists.length} playlist created on this day.
          </small>

        </div>

      </Card.Body>

    </Card>

  )
}
