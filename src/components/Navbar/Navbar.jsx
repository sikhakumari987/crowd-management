import React from 'react';
import './Navbar.css'
import logo from '../../assets/crowd.png'; 
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="navbar-logo" />
        <span className="navbar-title">CrowdSafe</span>
      </div>

      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/events">Events</a></li>
        <li><a href="/about">About</a></li>
      </ul>

      <div className="navbar-right">
  <Link to="/login" className="navbar-login">Login</Link>
</div>

    </nav>
  );
};

export default Navbar;