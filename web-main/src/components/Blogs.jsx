import React from "react";
import "./Blogs.css";

const Blogs = () => {
  const blogData = [
    {
      title: "5 Tips for Healthy Gums",
      desc: "Brushing isn't enough. Learn the best daily practices including flossing and professional cleanings.",
      img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Why Regular Checkups Matter",
      desc: "Preventative care helps avoid major dental surgeries and ensures long-term oral health.",
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09",
    },
    {
      title: "Busting Root Canal Myths",
      desc: "Modern root canal treatments are painless and highly effective in saving natural teeth.",
      img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe",
    },
    {
      title: "Teeth Whitening Guide",
      desc: "Discover safe and effective ways to brighten your smile with professional treatments.",
      img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
    },
    {
      title: "Dental Implants Explained",
      desc: "A permanent solution for missing teeth that looks and feels natural.",
      img: "https://images.unsplash.com/photo-1598257006626-48b0c252070d",
    },
    {
      title: "Kids Dental Care Tips",
      desc: "How to build strong oral hygiene habits for children from an early age.",
      img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5",
    },
  ];

  return (
    <section id="blogs" className="blogs-section">
      <div className="container">
        <h2 className="section-title">Dental Health Blog</h2>

        <div className="blog-grid">
          {blogData.map((blog, index) => (
            <div className="blog-card" key={index}>
              <div
                className="blog-img"
                style={{ backgroundImage: `url(${blog.img})` }}
              >
                <div className="overlay"></div>
              </div>

              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p>{blog.desc}</p>
                <a href="#readmore" className="read-btn">
                  Read Article →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;