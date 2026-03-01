import React, { useState, useEffect, useCallback } from "react";
import "./Testimonials.css";

const reviews = [
  {
    name: "Rahul S.",
    text: "Excellent service! My root canal was completely painless and stress-free.",
    rating: 5,
  },
  {
    name: "Priya M.",
    text: "Very clean clinic and professional staff. They explained everything clearly.",
    rating: 5,
  },
  {
    name: "Amit Sharma",
    text: "Teeth whitening results were amazing. Highly recommended!",
    rating: 4,
  },
  {
    name: "Neha Verma",
    text: "Best dental clinic in the area. Doctors are very experienced.",
    rating: 5,
  },
  {
    name: "Rohit Mehta",
    text: "Implant procedure was smooth and comfortable.",
    rating: 5,
  },
  {
    name: "Anjali Gupta",
    text: "Affordable pricing and modern equipment.",
    rating: 4,
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1200) {
        setCardsToShow(2);
      } else {
        setCardsToShow(3);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, []);

//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
//   };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const getVisibleCards = () => {
    const cards = [];
    for (let i = 0; i < cardsToShow; i++) {
      const index = (currentIndex + i) % reviews.length;
      cards.push(reviews[index]);
    }
    return cards;
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Patients Say</h2>

        <div
          className="carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* <button
            className="arrow left"
            onClick={prevSlide}
            aria-label="Previous Review"
          >
            &#10094;
          </button> */}

          <div className="cards-wrapper">
            {getVisibleCards().map((review, i) => (
              <div className="testimonial-card" key={`${review.name}-${i}`}>
                <div className="quote-icon">“</div>

                <div className="stars">
                  {"⭐".repeat(review.rating)}
                </div>

                <p className="review-text">{review.text}</p>

                <div className="patient-info">
                  <div className="avatar">
                    {review.name.charAt(0)}
                  </div>
                  <h4>{review.name}</h4>
                </div>
              </div>
            ))}
          </div>

          {/* <button
            className="arrow right"
            onClick={nextSlide}
            aria-label="Next Review"
          >
            &#10095;
          </button> */}
        </div>

        {/* Pagination Dots */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          {reviews.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                display: "inline-block",
                width: "10px",
                height: "10px",
                margin: "0 5px",
                borderRadius: "50%",
                backgroundColor: idx === currentIndex ? "#2563eb" : "#d1d5db",
                cursor: "pointer",
                transition: "background-color 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;