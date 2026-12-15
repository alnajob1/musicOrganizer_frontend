
import React from 'react'

import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'

export default function DashboardCharts({ songs = [], playlists = [] }) {

  const cardStyle = {
    backgroundColor: '#1b2735',
    border: '1px solid #293a4b',
    borderRadius: '10px',
    color: 'white'
  }

  // Genre-wise Song Count
  const genreCounts = {}

  songs.forEach(song => {

    const genre = song.genre || 'Unknown'

    if (genreCounts[genre]) {
      genreCounts[genre] += 1
    } else {
      genreCounts[genre] = 1
    }

  })

  const genreData = Object.keys(genreCounts).map(genre => ({
    name: genre,
    value: genreCounts[genre]
  }))

  // Artist-wise Song Count
  const artistCounts = {}

  songs.forEach(song => {

    const artist = song.artist?.trim() || 'Unknown'

    if (artistCounts[artist]) {
      artistCounts[artist] += 1
    } else {
      artistCounts[artist] = 1
    }

  })

  const artistData = Object.keys(artistCounts)
    .map(artist => ({
      artist,
      songs: artistCounts[artist]
    }))
    .sort((a, b) => b.songs - a.songs)
    .slice(0, 5)

  const chartColors = [
    '#10b981',
    '#6366f1',
    '#f59e0b',
    '#ec4899',
    '#06b6d4',
    '#a78bfa',
    '#f97316'
  ]

  const tooltipStyle = {
    contentStyle: {
      backgroundColor: '#101820',
      border: '1px solid #35434e',
      borderRadius: '8px',
      color: 'white'
    },
    labelStyle: {
      color: 'white'
    }
  }

  return (

    <Row className="g-3 mb-4">

      {/* Genre Pie Chart */}
      <Col lg={6}>

        <Card style={cardStyle} className="h-100">

          <Card.Body>

            <h6 className="fw-semibold mb-1">
              Genre Distribution
            </h6>

            <small style={{ color: '#8996a5' }}>
              Songs grouped by genre
            </small>

            {genreData.length > 0 ? (

              <ResponsiveContainer width="100%" height={280}>

                <PieChart>

                  <Pie
                    data={genreData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={45}
                    paddingAngle={3}
                    label
                  >

                    {genreData.map((entry, index) => (

                      <Cell
                        key={entry.name}
                        fill={chartColors[index % chartColors.length]}
                      />

                    ))}

                  </Pie>

                  <Tooltip {...tooltipStyle} />

                  <Legend
                    wrapperStyle={{
                      color: '#aab5c0',
                      fontSize: '12px'
                    }}
                  />

                </PieChart>

              </ResponsiveContainer>

            ) : (

              <div className="d-flex align-items-center justify-content-center text-secondary"
                style={{ height: '280px' }}>
                No genre data available
              </div>

            )}

          </Card.Body>

        </Card>

      </Col>

      {/* Artist Bar Chart */}
      <Col lg={6}>

        <Card style={cardStyle} className="h-100">

          <Card.Body>

            <h6 className="fw-semibold mb-1">
              Top Artists
            </h6>

            <small style={{ color: '#8996a5' }}>
              Artists with most songs
            </small>

            {artistData.length > 0 ? (

              <ResponsiveContainer width="100%" height={280}>

                <BarChart
                  data={artistData}
                  margin={{
                    top: 20,
                    right: 10,
                    left: -15,
                    bottom: 5
                  }}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#35434e"
                  />

                  <XAxis
                    dataKey="artist"
                    tick={{
                      fill: '#aab5c0',
                      fontSize: 10
                    }}
                    axisLine={{ stroke: '#35434e' }}
                    tickLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{
                      fill: '#aab5c0',
                      fontSize: 11
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip {...tooltipStyle} />

                  <Bar
                    dataKey="songs"
                    name="Songs"
                    fill="#10b981"
                    radius={[5, 5, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            ) : (

              <div className="d-flex align-items-center justify-content-center text-secondary"
                style={{ height: '280px' }}>
                No artist data available
              </div>

            )}

          </Card.Body>

        </Card>

      </Col>

    </Row>

  )
}
