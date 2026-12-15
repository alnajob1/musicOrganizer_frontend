
import React from 'react'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'

export default function SongFilters({
  search,
  setSearch,
  genre,
  setGenre,
  artist,
  setArtist,
  album,
  setAlbum,
  songs,
  showArtistAlbum = true
}) {

  const genres = ['All', ...new Set(songs.map(song => song.genre))]
  const artists = ['All', ...new Set(songs.map(song => song.artist))]
  const albums = ['All', ...new Set(songs.map(song => song.album))]

  const inputStyle = {
    backgroundColor: '#19232e',
    border: '1px solid #35434e',
    color: 'white'
  }

  return (
    <Row className="g-2 mb-4">

      <Col lg={showArtistAlbum ? 6 : 8} md={12}>
        <Form.Control
          placeholder="Search by song, artist, or album..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />
      </Col>

      <Col lg={showArtistAlbum ? 2 : 4} md={6}>
        <Form.Select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={inputStyle}
        >
          {genres.map(item => (
            <option key={item} value={item}>
              {item === 'All' ? 'Genre: All' : item}
            </option>
          ))}
        </Form.Select>
      </Col>

      {showArtistAlbum && (
        <>
          <Col lg={2} md={6}>
            <Form.Select
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              style={inputStyle}
            >
              {artists.map(item => (
                <option key={item} value={item}>
                  {item === 'All' ? 'Artist: All' : item}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col lg={2} md={6}>
            <Form.Select
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
              style={inputStyle}
            >
              {albums.map(item => (
                <option key={item} value={item}>
                  {item === 'All' ? 'Album: All' : item}
                </option>
              ))}
            </Form.Select>
          </Col>
        </>
      )}

    </Row>
  )
}
