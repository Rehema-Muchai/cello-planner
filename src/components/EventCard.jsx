function EventCard({ event }) {
  return (
    <div className="event-card">
      <div className="card-header">
        <span className="tag">{event.type}</span>
        <span className="status">{event.status}</span>
      </div>
      <h3>{event.title}</h3>
      <p className="detail">📅 {event.date}</p>
      <p className="detail">📍 {event.location}</p>
      <p className="detail">👥 {event.guests} Guests</p>
      <button className="action-btn">View Details</button>
    </div>
  );
}

export default EventCard;