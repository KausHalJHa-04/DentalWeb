import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="overlay"></div>

      <div className="hero-container">
        <div className="hero-left">
          <h1>
            Transforming Smiles with <span>Advanced Dental Care</span>
          </h1>

          <p className="subtitle">
            At <strong>Girdhar Dental Clinic</strong>, we combine modern
            technology, expert care, and a comfortable environment to ensure
            your smile stays healthy and confident for life.
          </p>

          <div className="stats">
            <div className="stat-card">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-card">
              <h3>5000+</h3>
              <p>Happy Patients</p>
            </div>
            <div className="stat-card">
              <h3>Modern</h3>
              <p>Equipment</p>
            </div>
          </div>

          <div className="timings">
            <p><strong>🕒 Timings:</strong></p>
            <p>Morning: 10:00 AM – 2:00 PM</p>
            <p>Evening: 5:00 PM – 9:00 PM</p>
          </div>

          <div className="buttons">
            <a href="#appointment" className="btn-primary">
              Book Appointment
            </a>
            <a href="#services" className="btn-outline">
              Our Services
            </a>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09"
            alt="Dental Clinic"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;