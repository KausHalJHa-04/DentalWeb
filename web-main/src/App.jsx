import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Appointment from './components/Appointment';
import Blogs from './components/Blogs';
import Footer from './components/Footer';
import './App.css'; // Keep your existing CSS here
import Service from './components/Service';

const App = () => {
  return (
    <div className="clinic-app">
      <Navbar />
      <Hero />
      <About />
      <Service />
      <Testimonials />
      <Appointment />
      <Blogs />
      <Footer />
    </div>
  );
};

export default App;