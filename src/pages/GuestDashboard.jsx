function ProfileDashboard() {
  return (
    <div className="dashboard-page">
      <h1 className="page-title">Profile Dashboard</h1>
      <p className="page-subtitle">Manage your settings and preferences.</p>
      
      <div className="profile-section" style={{
        background: 'var(--white)',
        padding: '32px',
        borderRadius: '16px',
        marginTop: '24px',
        boxShadow: 'var(--shadow)'
      }}>
        <h2>Profile Settings</h2>
        <p style={{color: 'var(--text-light)', marginTop: '8px'}}>
          Coming soon...
        </p>
      </div>
    </div>
  );
}

export default ProfileDashboard;