import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          <span className="logo-icon">🔥</span> MemeGen
        </Link>
        <ul className="navbar-menu">
          {token ? (
            <>
              <li className="nav-item">
                <Link to="/dashboard" className="nav-links">Explore</Link>
              </li>
              <li className="nav-item">
                <Link to="/create-meme" className="nav-links btn-create">
                  <span>+</span> Create Meme
                </Link>
              </li>
              <li className="nav-item user-profile">
                <div className="avatar">{user.username ? user.username.charAt(0).toUpperCase() : 'U'}</div>
                <button className="btn-logout" onClick={handleLogout}>Log Out</button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-links">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-links btn-signup">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
