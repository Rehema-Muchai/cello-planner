import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import './Login.css';

function Login() {
  const { login } = useContext(UserContext);

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-logo">Cello<span className="gold-text">Planner</span></h1>
        <p className="login-subtitle">Your all-in-one event management ecosystem</p>
        
        <button className="login-btn-main" onClick={() => login()}>
          Log In to Cello Planner
        </button>
        
        <p className="login-footer">Secure access for Organizers & Guests</p>
      </div>
    </div>
  );
}

export default Login;