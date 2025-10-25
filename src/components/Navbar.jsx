import React from "react";
import { FaHome, FaInfoCircle, FaUtensils, FaTags, FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">SweetBite 🍰</h1>

      {/* Desktop text links */}
      <div className="nav-links desktop">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/offers">Offers</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Mobile icon links only */}
      <div className="nav-links mobile">
        <Link to="/" aria-label="Home"><FaHome /></Link>
        <Link to="/about" aria-label="About"><FaInfoCircle /></Link>
        <Link to="/menu" aria-label="Menu"><FaUtensils /></Link>
        <Link to="/offers" aria-label="Offers"><FaTags /></Link>
        <Link to="/contact" aria-label="Contact"><FaPhone /></Link>
      </div>
    </nav>
  );
};

export default Navbar;
