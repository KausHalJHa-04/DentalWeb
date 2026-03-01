import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-container">
        <a href="#" className="logo" onClick={closeMenu}>
          <span className="logo-icon">🦷</span>
          <div className="logo-text">
            <h1>Girdhar Dental</h1>
            <p>Smile with Confidence</p>
          </div>
        </a>

        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <li className="nav-item">
            <a href="#about" className="nav-link" onClick={closeMenu}>About</a>
          </li>
          <li className="nav-item">
            <a href="#services" className="nav-link" onClick={closeMenu}>Services</a>
          </li>
          <li className="nav-item">
            <a href="#testimonials" className="nav-link" onClick={closeMenu}>Testimonials</a>
          </li>
          <li className="nav-item">
            <a href="#blogs" className="nav-link" onClick={closeMenu}>Blog</a>
          </li>
          <li className="nav-item">
            <a href="#appointment" className="nav-link" onClick={closeMenu}>Contact</a>
          </li>
          <li className="nav-item mobile-only">
            <a href="#appointment" className="btn-primary" onClick={closeMenu}>Book Now</a>
          </li>
        </ul>

        <div className="nav-actions">
          <a href="#appointment" className="btn-primary desktop-only">Book Appointment</a>
          
          <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
