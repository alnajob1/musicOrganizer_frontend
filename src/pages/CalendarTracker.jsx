
import React, { useEffect, useState } from 'react'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'
import Spinner from 'react-bootstrap/Spinner'

import Sidebar from '../components/Sidebar'
import CalendarGrid from '../components/CalendarGrid'
import ActivityPanel from '../components/ActivityPanel'

import { getActivitiesAPI } from '../services/apiServices'

import '../styles/Calendar.css'

export default function CalendarTracker() {

  // Logged-in user
  const currentUser = JSON.parse(
    localStorage.getItem('currentUser')
  )

  const userId = currentUser?.id

  // Current month and selected date
  const [currentMonth, setCurrentMonth] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  )

  const [selectedDate, setSelectedDate] = useState(new Date())

  // Activity data
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  // Format date as YYYY-MM-DD
  const formatDate = (date) => {

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`

  }

  // ================= FETCH ACTIVITIES =================

  const fetchActivities = async () => {

    try {

      setLoading(true)

      if (!userId) {
        setActivities([])
        return
      }

      const response = await getActivitiesAPI(userId)

      setActivities(response.data || [])

    } catch (error) {

      console.log('Activity fetching error:', error)
      alert('Unable to load calendar activities')

    } finally {

      setLoading(false)

    }

  }

  useEffect(() => {

    fetchActivities()

  }, [])

  // ================= EVENT DATES =================

  const eventDates = {}

  activities.forEach(activity => {

    if (!activity.date) return

    const date = activity.date

    if (!eventDates[date]) {
      eventDates[date] = []
    }

    if (activity.type === 'song') {

      if (!eventDates[date].includes('song')) {
        eventDates[date].push('song')
      }

    }

    if (activity.type === 'playlist') {

      if (!eventDates[date].includes('playlist')) {
        eventDates[date].push('playlist')
      }

    }

  })

  // ================= SELECTED DATE ACTIVITIES =================

  const selectedDateActivities = activities.filter(
    activity => activity.date === formatDate(selectedDate)
  )

  const selectedActivities = {

    songs: selectedDateActivities
      .filter(activity => activity.type === 'song')
      .map(activity => ({
        name: activity.name,
        artist: activity.artist || '',
        duration: activity.duration || '00:00',
        time: activity.time || ''
      })),

    playlists: selectedDateActivities
      .filter(activity => activity.type === 'playlist')
      .map(activity => ({
        name: activity.name,
        songCount: activity.songCount || 0,
        duration: activity.duration || '0 mins',
        time: activity.time || ''
      }))

  }

  // ================= MONTH CHANGE =================

  const handleMonthChange = (value) => {

    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + value,
        1
      )
    )

  }

  // ================= EXPORT CSV =================

  const exportActivity = () => {

    const rows = [
      ['Type', 'Name', 'Artist / Details', 'Time']
    ]

    selectedActivities.songs.forEach(song => {

      rows.push([
        'Song',
        song.name,
        song.artist,
        song.time
      ])

    })

    selectedActivities.playlists.forEach(playlist => {

      rows.push([
        'Playlist',
        playlist.name,
        `${playlist.songCount} Songs`,
        playlist.time
      ])

    })

    // Escape CSV values
    const csvContent = rows
      .map(row =>
        row.map(value =>
          `"${String(value ?? '').replace(/"/g, '""')}"`
        ).join(',')
      )
      .join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    })

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')

    link.href = url
    link.download = `activity-log-${formatDate(selectedDate)}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)

  }

  // ================= UI =================

  return (

    <Container fluid className="calendar-page p-0">

      <div className="d-flex">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="calendar-main flex-grow-1 p-3 p-md-4">

          {/* Page Heading */}
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

            <div>

              <p className="text-secondary small mb-2">
                Dashboard / Calendar Tracker
              </p>

              <h2 className="text-light fw-bold mb-1">
                Calendar Tracker
              </h2>

              <p className="text-secondary mb-0">
                Track song additions and playlist creation dates
              </p>

            </div>

            <Button
              className="export-button"
              onClick={exportActivity}
              disabled={loading || (
                selectedActivities.songs.length === 0 &&
                selectedActivities.playlists.length === 0
              )}
            >

              <i className="bi bi-download me-2"></i>
              Export Activity Log

            </Button>

          </div>

          {/* Calendar and Activity */}
          {loading ? (

            <div className="text-center py-5">

              <Spinner animation="border" variant="success" />

              <p className="text-secondary mt-3">
                Loading calendar activities...
              </p>

            </div>

          ) : (

            <Row className="g-3">

              <Col xs={12} xl={7}>

                <CalendarGrid
                  currentMonth={currentMonth}
                  selectedDate={selectedDate}
                  onMonthChange={handleMonthChange}
                  onDateSelect={setSelectedDate}
                  eventDates={eventDates}
                />

              </Col>

              <Col xs={12} xl={5}>

                <ActivityPanel
                  selectedDate={selectedDate}
                  activities={selectedActivities}
                />

              </Col>

            </Row>

          )}

        </div>

      </div>

    </Container>

  )

}
