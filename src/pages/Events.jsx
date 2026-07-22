import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import './Events.css';

function Events() {
  const { events, addEvent } = useContext(AppContext);
  const [formData, setFormData] = useState({ title: '', date: '', location: '', budget: '' });
  const [search, setSearch] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.budget) return;
    addEvent({ ...formData, budget: Number(formData.budget) });
    setFormData({ title: '', date: '', location: '', budget: '' });
  };

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(search.toLowerCase()) ||
    event.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="events-page">
      <div className="page-header">
        <h1 className="page-title">My Events</h1>
      </div>

      <input
        type="text"
        placeholder="🔍 Search events by name or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label>Event Title</label>
          <input type="text" placeholder="e.g. Birthday Party" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input type="text" placeholder="e.g. Nairobi" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Budget ($)</label>
          <input type="number" placeholder="5000" value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} required />
        </div>
        <button type="submit" className="create-event-btn">+ Add Event</button>
      </form>

      <div className="events-grid">
        {filteredEvents.map((event) => (
          <Link key={event.id} to={`/event/${event.id}`} className="event-card-link">
            <div className="event-card">
              <span className={`status-badge ${event.status.toLowerCase()}`}>{event.status}</span>
              <h3 className="event-title">{event.title}</h3>
              <p className="detail">📅 {event.date}</p>
              <p className="detail"> {event.location}</p>
              <p className="detail">💵 Budget: ${event.budget?.toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Events;