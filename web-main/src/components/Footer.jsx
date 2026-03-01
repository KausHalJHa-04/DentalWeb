import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">

        {/* Clinic Info */}
        <div className="footer-col">
          <h3>Girdhar Dental Clinic</h3>
          <p>
            A Complete Dental Clinic providing advanced, compassionate care
            for the whole family.
          </p>

          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-whatsapp"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#about">About the Doctors</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#blogs">Dental Blog</a></li>
            <li><a href="#appointment">Book Appointment</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h3>Contact & Visit</h3>
          <p>📞 9811190426</p>
          <p>
            📍 H-28, Shop No. 1, New Lahore Shastri Nagar,
            Delhi-110031
          </p>

          <div className="footer-timings">
            <p><strong>Morning:</strong> 10:00 a.m. – 2:00 p.m.</p>
            <p><strong>Evening:</strong> 5:00 p.m. – 9:00 p.m.</p>
          </div>

          <a
            href="https://wa.me/919811190426"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Girdhar Dental Clinic. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;