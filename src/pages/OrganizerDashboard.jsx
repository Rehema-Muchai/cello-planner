function OrganizerDashboard() {
  const stats = [
    { label: "Total Events", value: "12", color: "var(--primary-lavender)" },
    { label: "Active Tasks", value: "45", color: "var(--accent-gold)" },
    { label: "Total Guests", value: "1,240", color: "#4CAF50" },
    { label: "Budget Used", value: "$12,500", color: "#F44336" }
  ];

  return (
    <div>
      <h1 className="page-title">Welcome back, Organizer!</h1>
      <p className="page-subtitle">Here is what is happening with your events today.</p>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <p className="stat-label">{stat.label}</p>
            <h2 className="stat-value" style={{ color: stat.color }}>{stat.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrganizerDashboard;