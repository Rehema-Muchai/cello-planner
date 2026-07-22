import { useState } from 'react';
import './Dashboard.css';

function AdminDashboard() {
  const [events] = useState([
    { id: 1, title: 'mmm', location: 'Kiambu Mall', status: 'DRAFT', type: 'SOCIAL' },
    { id: 2, title: "Nancy's Graduation", location: 'Maldives', status: 'DRAFT', type: 'SOCIAL' },
    { id: 3, title: 'yyy', location: 'Kiambu Mall', status: 'DRAFT', type: 'SOCIAL' },
  ]);

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Your Events</h1>
          <p className="page-subtitle">Manage your upcoming celebrations and gatherings.</p>
        </div>
        <button className="create-event-btn">
          <span>+</span> Create an Event
        </button>
      </div>

      <div className="events-grid">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <div className="card-badges">
              <span className="badge draft">{event.status}</span>
              <span className="badge social">{event.type}</span>
            </div>
            
            <div className="card-image-placeholder">
              {event.title}
            </div>
            
            <div className="card-content">
              <h3 className="event-title">{event.title}</h3>
              <p className="event-location"> {event.location}</p>
              
              <div className="card-actions">
                <button className="action-btn share">🔗</button>
                <button className="action-btn edit">✏️</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;