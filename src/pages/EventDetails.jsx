import { useParams, useNavigate } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import './EventDetails.css';

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, deleteEvent, updateEventTitle } = useContext(AppContext);
  const [event, setEvent] = useState(null);
  
  // Modal States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); // New state
  const [editForm, setEditForm] = useState({ title: '', date: '', location: '', budget: '' });

  useEffect(() => {
    const foundEvent = events.find(e => e.id === Number(id));
    setEvent(foundEvent);
  }, [id, events]);

  const openEditModal = () => {
    if (event) {
      setEditForm({
        title: event.title,
        date: event.date,
        location: event.location,
        budget: event.budget
      });
      setIsEditModalOpen(true);
    }
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    updateEventTitle(Number(id), editForm.title);
    setEvent({ ...event, ...editForm });
    setIsEditModalOpen(false);
  };

  // Handle Delete (no more window.confirm!)
  const handleDelete = () => {
    deleteEvent(Number(id));
    setIsDeleteModalOpen(false); // Close modal
    navigate('/events'); // Go back to events list
  };

  if (!event) return <div className="event-not-found">Event not found. <button onClick={() => navigate('/events')}>Go Back</button></div>;

  return (
    <div className="event-details-page">
      <button onClick={() => navigate(-1)} className="back-button">← Back to Events</button>

      <div className="event-details-card">
        <div className="event-header">
          <h1>{event.title}</h1>
          <span className={`status-badge ${event.status.toLowerCase()}`}>{event.status}</span>
        </div>

        <div className="event-info-grid">
          <div className="info-item"><span className="info-label">📅 Date</span><p>{event.date}</p></div>
          <div className="info-item"><span className="info-label">📍 Location</span><p>{event.location}</p></div>
          <div className="info-item"><span className="info-label">💵 Budget</span><p>${event.budget?.toLocaleString()}</p></div>
        </div>

        <div className="event-actions">
          <button className="action-btn primary" onClick={openEditModal}>Edit Event</button>
          <button className="action-btn secondary" onClick={() => navigate('/tasks')}>View Tasks</button>
          <button className="action-btn danger" onClick={() => setIsDeleteModalOpen(true)}>Delete Event</button>
        </div>
      </div>

      {/* --- EDIT MODAL --- */}
      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Edit Event Details</h2>
              <button className="close-btn" onClick={() => setIsEditModalOpen(false)}></button>
            </div>
            <form onSubmit={handleSaveEdit} className="modal-form">
              <div className="form-group">
                <label>Event Title</label>
                <input type="text" value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" value={editForm.date} onChange={(e) => setEditForm({...editForm, date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" value={editForm.location} onChange={(e) => setEditForm({...editForm, location: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Budget ($)</label>
                <input type="number" value={editForm.budget} onChange={(e) => setEditForm({...editForm, budget: e.target.value})} />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- DELETE CONFIRMATION MODAL --- */}
      {isDeleteModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content delete-modal">
            <div className="modal-header">
              <h2>⚠️ Delete Event</h2>
              <button className="close-btn" onClick={() => setIsDeleteModalOpen(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete <strong>"{event.title}"</strong>?</p>
              <p className="warning-text">This action cannot be undone.</p>
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setIsDeleteModalOpen(false)}>Cancel</button>
              <button className="delete-confirm-btn" onClick={handleDelete}>Yes, Delete Event</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventDetails;