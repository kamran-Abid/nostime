import { useState } from 'react'
import './NewRecordForm.css'

function NewRecordForm({ onAddEvent }) {
    const [formData, setFormData] = useState({
        eventName: '',
        description: '',
        date: '',
        isPublic: false
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.eventName || !formData.date) {
            alert('Please fill in event name and date')
            return
        }

        onAddEvent(formData)

        // Reset form
        setFormData({
            eventName: '',
            description: '',
            date: '',
            isPublic: false
        })

        alert('Event added successfully!')
    }

    return (
        <div className="new-record-form">
            <h2>Add New Memory</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="eventName">Event Name *</label>
                    <input
                        type="text"
                        id="eventName"
                        name="eventName"
                        value={formData.eventName}
                        onChange={handleChange}
                        placeholder="e.g., Birthday Party, Annual Dinner"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Share the details of this memory..."
                        rows="5"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="date">Date *</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="isPublic"
                            checked={formData.isPublic}
                            onChange={handleChange}
                        />
                        <span className="checkbox-text">
                            {formData.isPublic ? '🔓 Public' : '🔒 Private'}
                        </span>
                        <span className="checkbox-hint">
                            {formData.isPublic
                                ? 'This event can be shared with others'
                                : 'This event is private and only visible to you'}
                        </span>
                    </label>
                </div>

                <button type="submit" className="submit-button">
                    Add Memory
                </button>
            </form>
        </div>
    )
}

export default NewRecordForm


