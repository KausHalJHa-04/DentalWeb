import React from "react";
import "./Service.css";

const Service = () => {
  const services = [
    {
      id: 1,
      title: "Preventive Dentistry",
      desc: "Regular checkups, cleaning, and oral hygiene care to keep your smile healthy.",
      icon: "🛡️",
    },
    {
      id: 2,
      title: "Root Canal Treatment",
      desc: "Advanced painless root canal procedures to save your natural teeth.",
      icon: "🦷",
    },
    {
      id: 3,
      title: "Dental Implants",
      desc: "Permanent and natural-looking tooth replacements for a complete smile.",
      icon: "🔩",
    },
    {
      id: 4,
      title: "Teeth Whitening",
      desc: "Professional whitening treatments for a brighter, more confident smile.",
      icon: "✨",
    },
    {
      id: 5,
      title: "Orthodontics",
      desc: "Braces and clear aligners to straighten your teeth perfectly.",
      icon: "😁",
    },
    {
      id: 6,
      title: "Cosmetic Dentistry",
      desc: "Smile designing, veneers, and aesthetic treatments for a makeover.",
      icon: "🎨",
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Premium Services</h2>
          <p className="section-subtitle">We offer a comprehensive range of dental treatments using the latest technology to ensure the best care for your teeth.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="icon-box">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="#appointment" className="service-btn">
                Book Now <span className="arrow">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;