import { useState, useEffect } from 'react'
import './App.css'
import NewRecordForm from './components/NewRecordForm'
import Timeline from './components/Timeline'

function App() {
  const [events, setEvents] = useState([])
  const [activeView, setActiveView] = useState('form') // 'form' or 'timeline'
  const [filter, setFilter] = useState('all') // 'all', 'public', 'private'

  // Load events from localStorage on mount
  useEffect(() => {
    const savedEvents = localStorage.getItem('nostime-events')
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents))
    }
  }, [])

  // Save events to localStorage whenever events change
  useEffect(() => {
    localStorage.setItem('nostime-events', JSON.stringify(events))
  }, [events])

  const handleAddEvent = (event) => {
    const newEvent = {
      id: Date.now(),
      ...event,
      date: new Date(event.date).toISOString()
    }
    setEvents([...events, newEvent])
  }

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(event => event.id !== id))
  }

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true
    if (filter === 'public') return event.isPublic === true
    if (filter === 'private') return event.isPublic === false
    return true
  })

  return (
    <div className="App">
      <header className="app-header">
        <h1>Nostime</h1>
        <p className="subtitle">Your Personal Memory Timeline</p>
      </header>

      <div className="main-container">
        <div className="view-tabs">
          <button
            className={`tab ${activeView === 'form' ? 'active' : ''}`}
            onClick={() => setActiveView('form')}
          >
            New Record
          </button>
          <button
            className={`tab ${activeView === 'timeline' ? 'active' : ''}`}
            onClick={() => setActiveView('timeline')}
          >
            Timeline
          </button>
        </div>

        <div className="content-area">
          {activeView === 'form' && (
            <NewRecordForm onAddEvent={handleAddEvent} />
          )}
          {activeView === 'timeline' && (
            <Timeline 
              events={filteredEvents} 
              onDeleteEvent={handleDeleteEvent}
              filter={filter}
              onFilterChange={setFilter}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default App

