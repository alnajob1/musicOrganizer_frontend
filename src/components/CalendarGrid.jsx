
import React from 'react'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'

export default function CalendarGrid({
  currentMonth,
  selectedDate,
  onMonthChange,
  onDateSelect,
  eventDates
}) {

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const totalDays = new Date(year, month + 1, 0).getDate()

  const totalCells = Math.ceil((firstDay + totalDays) / 7) * 7

  const dates = []

  for (let i = 0; i < totalCells; i++) {
    dates.push(new Date(year, month, 1 - firstDay + i))
  }

  const formatDate = (date) => {
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')

    return `${y}-${m}-${d}`
  }

  const monthName = currentMonth.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (

    <Card className="calendar-card h-100">

      <Card.Header className="calendar-card-header">
        <h5 className="mb-0 fw-semibold text-light">
          Monthly Activity Calendar
        </h5>
      </Card.Header>

      <Card.Body>

        {/* Month Navigation */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">

          <div className="d-flex align-items-center gap-3">

            <h6 className="text-light mb-0 fw-semibold">
              {monthName}
            </h6>

            <Button
              variant="link"
              className="calendar-arrow"
              onClick={() => onMonthChange(-1)}
            >
              <i className="bi bi-chevron-left"></i>
            </Button>

            <Button
              variant="link"
              className="calendar-arrow"
              onClick={() => onMonthChange(1)}
            >
              <i className="bi bi-chevron-right"></i>
            </Button>

          </div>

          <div className="d-flex gap-3 flex-wrap">

            <small className="text-secondary">
              <i className="bi bi-circle-fill text-success me-1"></i>
              Songs Added
            </small>

            <small className="text-secondary">
              <i className="bi bi-circle-fill text-info me-1"></i>
              Playlist Created
            </small>

          </div>

        </div>

        {/* Weekdays */}
        <div className="calendar-grid mb-2">

          {weekdays.map((day) => (
            <div key={day} className="calendar-weekday">
              {day}
            </div>
          ))}

        </div>

        {/* Calendar Dates */}
        <div className="calendar-grid">

          {dates.map((date, index) => {

            const dateKey = formatDate(date)
            const isCurrentMonth = date.getMonth() === month
            const isSelected = formatDate(selectedDate) === dateKey
            const events = eventDates[dateKey] || []

            return (

              <button
                key={index}
                type="button"
                className={`calendar-date
                  ${!isCurrentMonth ? 'other-month' : ''}
                  ${isSelected ? 'selected-date' : ''}
                `}
                onClick={() => onDateSelect(date)}
              >

                <span>{date.getDate()}</span>

                <div className="calendar-dots">

                  {events.includes('song') && (
                    <span className="event-dot song-dot"></span>
                  )}

                  {events.includes('playlist') && (
                    <span className="event-dot playlist-dot"></span>
                  )}

                </div>

              </button>

            )
          })}

        </div>

      </Card.Body>

    </Card>

  )
}
