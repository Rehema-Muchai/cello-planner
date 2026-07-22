import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Spinner from '../components/Spinner';
import './Dashboard.css';

function Dashboard() {
  const { events, tasks, expenses, loading, error } = useContext(AppContext);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error Loading Dashboard</h2>
        <p>{error}</p>
      </div>
    );
  }

  const totalBudget = events.reduce((sum, event) => sum + (event.budget || 0), 0);
  const pendingTasks = tasks.filter(t => t.status !== 'done').length;
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="dashboard-page">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🎉</div>
          <div className="stat-info">
            <h3>Total Events</h3>
            <p className="stat-value">{events.length}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>Pending Tasks</h3>
            <p className="stat-value">{pendingTasks}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Budget Used</h3>
            <p className="stat-value">${totalSpent.toLocaleString()}</p>
            <p className="stat-sub">of ${totalBudget.toLocaleString()}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>Active Projects</h3>
            <p className="stat-value">{events.filter(e => e.status === 'Planning').length}</p>
          </div>
        </div>
      </div>

      <div className="recent-section">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {events.slice(0, 3).map((event, index) => (
            <div key={event.id} className="activity-item">
              <span className="activity-icon">{index === 0 ? '✓' : index === 1 ? '+' : '$'}</span>
              <div className="activity-content">
                <p className="activity-text">
                  {index === 0 ? 'Completed' : index === 1 ? 'Added' : 'Budget updated for'} {event.title}
                </p>
                <span className="activity-time">{index + 1} {index === 0 ? 'hours' : 'days'} ago</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;