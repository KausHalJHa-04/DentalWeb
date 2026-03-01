import React, { useState } from "react";
import "./Appointment.css";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    service: "",
    message: "",
  });

  const [status, setStatus] = useState(""); // "", "sending", "success", "error"

  const ownerNumber = "918882445461"; // 🔁 Replace with clinic number
  const accessKey = "c39e8d29-911c-4ddc-b937-b556d6cbd61b"; // 🔁 Replace with Web3Forms key

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const formatDate = (dateString) => {
    const options = { day: "numeric", month: "long", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-IN", options);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formattedDate = formatDate(formData.date);

    /* ===== WHATSAPP MESSAGE (CLEAN FORMAT) ===== */
    const whatsappMessage =
`*NEW APPOINTMENT REQUEST*

Name: ${formData.name}
Phone: ${formData.phone}
Preferred Date: ${formattedDate}
Service: ${formData.service}

Patient Message:
${formData.message || "No additional message provided."}

Please confirm this appointment.`;

    const whatsappURL =
      `https://wa.me/${ownerNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    /* ===== EMAIL SEND (WEB3FORMS) ===== */
    const emailData = {
      access_key: accessKey,
      subject: "New Dental Appointment Booking",
      from_name: formData.name,
      message: `
New Appointment Request

Name: ${formData.name}
Phone: ${formData.phone}
Preferred Date: ${formattedDate}
Service: ${formData.service}

Message:
${formData.message}
      `,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      if (response.ok) {
        setStatus("success");
        window.open(whatsappURL, "_blank");
        setFormData({
          name: "",
          phone: "",
          date: "",
          service: "",
          message: "",
        });
        setTimeout(() => setStatus(""), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="appointment" className="appointment-section">
      <div className="container appointment-container">
        {/* Left Side: Text & Info */}
        <div className="appointment-content">
          <h2 className="section-title">Book Your Visit</h2>
          <p className="section-subtitle">
            Ready to smile with confidence? Schedule your appointment today.
            We offer flexible timings to suit your busy schedule.
          </p>

          <div className="contact-highlights">
            <div className="highlight-item">
              <span className="icon">📞</span>
              <div>
                <h4>Call Us Directly</h4>
                <p>+91 98111 90426</p>
              </div>
            </div>
            <div className="highlight-item">
              <span className="icon">📍</span>
              <div>
                <h4>Visit Clinic</h4>
                <p>Shastri Nagar, Delhi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="form-wrapper">
          <form className="appointment-form" onSubmit={handleSubmit}>
            <h3>Request Appointment</h3>

            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
              />
              <span className="input-icon">👤</span>
            </div>

            <div className="input-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={handleChange}
              />
              <span className="input-icon">📞</span>
            </div>

            <div className="row-group">
              <div className="input-group">
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group">
                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="" disabled>Select Service</option>
                  <option value="General Checkup">General Checkup</option>
                  <option value="Root Canal">Root Canal</option>
                  <option value="Teeth Whitening">Teeth Whitening</option>
                  <option value="Dental Implant">Dental Implant</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <textarea
                name="message"
                rows="3"
                placeholder="Any specific concerns?"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="btn-submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Confirm Booking"}
            </button>

            {status === "success" && <p className="success-msg">✅ Request sent successfully!</p>}
            {status === "error" && <p className="error-msg">❌ Something went wrong. Try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Appointment;