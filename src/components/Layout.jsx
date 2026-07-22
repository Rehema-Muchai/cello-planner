import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { ThemeContext } from '../context/ThemeContext'; // Import Theme
import './Layout.css';

function Layout({ children }) {
  const location = useLocation();
  const { user, logout } = useContext(UserContext);
  const { isDark, toggleTheme } = useContext(ThemeContext); // Get theme functions

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/events', label: 'My Events', icon: '' },
    { path: '/tasks', label: 'Task Board', icon: '✅' },
    { path: '/budget', label: 'Budget Ledger', icon: '💰' },
  ];

  const currentPage = navItems.find(item => item.path === location.pathname)?.label || 'Dashboard';

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo-area">
          <h2 className="logo">Cello<span className="gold-text">Planner</span></h2>
        </div>
        <nav className="sidebar-nav">
          <p className="nav-header">WORKSPACE</p>
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}>
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1 className="page-header-title">{currentPage}</h1>
          
          <div className="user-profile">
            {/* THEME TOGGLE BUTTON */}
            <button onClick={toggleTheme} className="theme-toggle-btn">
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>

            <div className="user-info">
              <span className="user-name">{user?.name || 'User'}</span>
              <span className="user-role">Lead Organizer</span>
            </div>
            <div className="avatar">{user?.name?.charAt(0) || 'U'}</div>
            <button onClick={logout} className="logout-btn">Logout</button>
          </div>
        </header>
        
        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;