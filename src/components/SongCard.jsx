
import React from 'react'

import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'

export default function SongCard({
  song,
  variant = 'library',
  onFavorite,
  onAdd,
  onEdit,
  onDelete
}) {

  const isFavoritePage = variant === 'favorite'

  return (

    <Card
      className="h-100"
      style={{
        backgroundColor: '#1b2735',
        border: '1px solid #35434e',
        borderRadius: '10px',
        color: 'white',
        overflow: 'hidden'
      }}
    >

      <Card.Body className="p-3">

        {isFavoritePage ? (

          // Favorites Card
          <div className="d-flex gap-3 align-items-center">

            <img
              src={song.coverImage}
              alt={song.songName}
              style={{
                width: '100px',
                height: '100px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />

            <div className="flex-grow-1">

              <span
                className="badge rounded-pill mb-2"
                style={{
                  backgroundColor: '#16483f',
                  color: '#72e5bd'
                }}
              >
                {song.genre}
              </span>

              <div className="d-flex gap-2 mb-2">

                <small className="text-secondary">
                  {song.duration}
                </small>

                <small className="text-secondary">
                  {song.releaseYear}
                </small>

              </div>

              <h6 className="mb-1">
                {song.songName}
              </h6>

              <small className="text-secondary">
                {song.artist}
              </small>

            </div>

          </div>

        ) : (

          // Songs Library Card
          <div className="d-flex gap-3 align-items-center">

            <img
              src={song.coverImage}
              alt={song.songName}
              style={{
                width: '85px',
                height: '85px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />

            <div className="flex-grow-1">

              <div className="d-flex justify-content-between">

                <span
                  className="badge rounded-pill"
                  style={{
                    backgroundColor: '#16483f',
                    color: '#72e5bd'
                  }}
                >
                  {song.genre}
                </span>

                <small className="text-secondary">
                  {song.duration}
                </small>

              </div>

              <h6 className="mt-2 mb-1">
                {song.songName}
              </h6>

              <small className="d-block text-secondary">
                {song.artist}
              </small>

              <small className="d-block text-secondary">
                {song.album}
              </small>

            </div>

          </div>

        )}

      </Card.Body>

      <Card.Footer
        className="d-flex justify-content-between align-items-center px-3 py-2"
        style={{
          backgroundColor: '#202d3a',
          borderTop: '1px solid #35434e'
        }}
      >

        {/* Favorite Button */}
        <Button
          variant="link"
          className="p-0"
          onClick={() => onFavorite && onFavorite(song.id)}
          title={song.favorite ? 'Remove from favorites' : 'Add to favorites'}
        >

          <i
            className={`bi ${
              song.favorite ? 'bi-heart-fill' : 'bi-heart'
            }`}
            style={{
              color: song.favorite ? '#10b981' : '#aab5c0',
              fontSize: '19px'
            }}
          ></i>

        </Button>

        <div className="d-flex gap-3 align-items-center">

          {/* Add to Playlist */}
          <Button
            variant="link"
            className="p-0"
            onClick={() => onAdd && onAdd(song)}
            title="Add to playlist"
          >
            <i className="bi bi-plus-lg text-secondary fs-5"></i>
          </Button>

          {isFavoritePage ? (

            <Button
              variant="link"
              className="p-0"
              onClick={() => alert(`Song: ${song.songName}`)}
              title="Song details"
            >
              <i className="bi bi-box-arrow-up-right text-secondary"></i>
            </Button>

          ) : (

            <>

              {/* Edit */}
              <Button
                variant="link"
                className="p-0"
                onClick={() => onEdit && onEdit(song)}
                title="Edit song"
              >
                <i className="bi bi-pencil text-secondary"></i>
              </Button>

              {/* Delete */}
              <Button
                variant="link"
                className="p-0"
                onClick={() => onDelete && onDelete(song.id)}
                title="Delete song"
              >
                <i className="bi bi-trash text-danger"></i>
              </Button>

            </>

          )}

        </div>

      </Card.Footer>

    </Card>

  )

}
