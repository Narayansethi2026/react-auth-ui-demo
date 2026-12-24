import { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onLoginClick, session, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="/" className="navbar-logo">🚀 MyApp</a>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Auth Buttons */}
        {session ? (
          <button className="navbar-login" onClick={onLogout}>
            Sign Out
          </button>
        ) : (
          <button className="navbar-login" onClick={onLoginClick}>
            Login
          </button>
        )}

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;