import { useMemo } from 'react'
import './Timeline.css'

function Timeline({ events, onDeleteEvent, filter, onFilterChange }) {
    const currentYear = new Date().getFullYear()
    const lastYear = currentYear - 1

    // Group events by year
    const eventsByYear = useMemo(() => {
        const grouped = {}
        events.forEach(event => {
            const eventDate = new Date(event.date)
            const year = eventDate.getFullYear()
            if (!grouped[year]) {
                grouped[year] = []
            }
            grouped[year].push(event)
        })

        // Sort events within each year by date (newest first)
        Object.keys(grouped).forEach(year => {
            grouped[year].sort((a, b) => new Date(b.date) - new Date(a.date))
        })

        return grouped
    }, [events])

    // Get sorted years (newest first)
    const sortedYears = useMemo(() => {
        return Object.keys(eventsByYear).sort((a, b) => parseInt(b) - parseInt(a))
    }, [eventsByYear])

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const getYearLabel = (year) => {
        const yearInt = parseInt(year)
        if (yearInt === currentYear) return `${year} (This Year)`
        if (yearInt === lastYear) return `${year} (Last Year) ⭐`
        return year
    }

    if (events.length === 0) {
        return (
            <div className="timeline-empty">
                <p>No memories yet. Start adding your first memory!</p>
            </div>
        )
    }

    return (
        <div className="timeline">
            <div className="timeline-header">
                <h2>Your Memory Timeline</h2>
                <div className="filter-buttons">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => onFilterChange('all')}
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${filter === 'public' ? 'active' : ''}`}
                        onClick={() => onFilterChange('public')}
                    >
                        🔓 Public
                    </button>
                    <button
                        className={`filter-btn ${filter === 'private' ? 'active' : ''}`}
                        onClick={() => onFilterChange('private')}
                    >
                        🔒 Private
                    </button>
                </div>
            </div>

            <div className="timeline-content">
                {sortedYears.map(year => (
                    <div
                        key={year}
                        className={`year-section ${parseInt(year) === lastYear ? 'last-year' : ''}`}
                    >
                        <div className="year-header">
                            <h3>{getYearLabel(year)}</h3>
                            <span className="event-count">
                                {eventsByYear[year].length} {eventsByYear[year].length === 1 ? 'event' : 'events'}
                            </span>
                        </div>

                        <div className="events-list">
                            {eventsByYear[year].map(event => (
                                <div key={event.id} className="timeline-event">
                                    <div className="event-date-badge">
                                        {formatDate(event.date)}
                                    </div>
                                    <div className="event-content">
                                        <div className="event-header">
                                            <h4>{event.eventName}</h4>
                                            <span className={`privacy-badge ${event.isPublic ? 'public' : 'private'}`}>
                                                {event.isPublic ? '🔓 Public' : '🔒 Private'}
                                            </span>
                                        </div>
                                        {event.description && (
                                            <p className="event-description">{event.description}</p>
                                        )}
                                        <button
                                            className="delete-button"
                                            onClick={() => {
                                                if (window.confirm('Are you sure you want to delete this memory?')) {
                                                    onDeleteEvent(event.id)
                                                }
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Timeline


