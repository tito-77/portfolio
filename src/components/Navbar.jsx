import React from 'react';
// import { Link } from 'react-router-dom';
import'./Navbar.css'

const Navbar = () => (
  <nav className="navbar">
    <div className="navbarlogo">
      {/* <Link to="/" className="text-xl font-bold">MyPortfolio</Link> */}
      <div className="navbarlinks">
        <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/Projects">Projects</a></li>
        <li><a href="/Contact">Contact</a></li>
        <li><a href="/About">About</a></li>
      </ul>
    </div>
    </div>
  </nav>
);

export default Navbar;