import { useState } from "react";
import './Navbar.css';

const Navbar = () => {
    const[menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-container">

                <a href="//" className="navbar-logo">
                MATRIX
                </a>

                <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                  <li><a href="#home">home</a></li>
                  <li><a href="about">About</a></li>
                  <li><a href="#service">Service</a></li>
                  <li><a href="#contact">contact</a></li>

                </ul> 
                <button className="navbar-login">Login</button>

                <button className="navbar-toggle"
                  onClick={() => setMenuOpen(!menuOpen)}>
                     {menuOpen ? '✕' : '☰'}
                  </button>

                
             </div>      
        </nav>
    )
};
export default Navbar;