import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">Meet Our Experts</h2>
        <p className="section-subtitle">
          With decades of combined experience, our specialists are dedicated to
          delivering exceptional dental care with precision and compassion.
        </p>

        <div className="doctor-cards">
          <div className="doctor-card">
            <div className="doctor-img">
              <img
                src="https://images.unsplash.com/photo-1537368910025-700350fe46c7"
                alt="Dr. K. K. Kakkar"
              />
            </div>
            <h3>Dr. K. K. Kakkar</h3>
            <p className="credentials">LDS, MIDA</p>
            <p>
              Member of the Dental Council of India. Specializes in advanced
              restorative dentistry and patient comfort.
            </p>
          </div>

          <div className="doctor-card">
            <div className="doctor-img">
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                alt="Dr. Sumit Girdhar"
              />
            </div>
            <h3>Dr. Sumit Girdhar</h3>
            <p className="credentials">Dental Surgeon</p>
            <p>
              Expert in dental surgeries, root canals, cosmetic dentistry, and
              modern smile design treatments.
            </p>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default About;